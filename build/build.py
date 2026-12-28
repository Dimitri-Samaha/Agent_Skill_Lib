"""Build every skill into the dist/ folder (see CONTRACT.md).

Usage (from the project folder):
    python build/build.py

Reads:  skills/<id>/skill.json, manager.md, modules/*.md
        shared/modules/*.md, shared/partials/*.md
        skills/domains.json, build/config.json, build/templates/*
Writes: dist/  (deleted and rebuilt each time; never edit it by hand)

Only the Python standard library is used.
"""

from __future__ import annotations

import html
import json
import re
import shutil
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS_DIR = ROOT / "skills"
SHARED_DIR = ROOT / "shared"
BUILD_DIR = ROOT / "build"
DIST_DIR = ROOT / "dist"
KITS_DIR = ROOT / "kits"
GUIDES_DIR = ROOT / "guides"
WEBSITE_DIR = ROOT / "website"
WEBSITE_COPY = WEBSITE_DIR / "dist"  # generated copy of dist/ for the website; never edit by hand

NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
FULL_ONLY_RE = re.compile(r"<!--\s*full-only\s*-->(.*?)<!--\s*/full-only\s*-->", re.S)
PLACEHOLDERS = ("{{CORE_RULES}}", "{{PERSONALIZATION}}", "{{MODULES_LOCATION}}")
ZIP_DATE = (2026, 1, 1, 0, 0, 0)  # fixed date so identical input gives identical zips

MODULES_LOCATION = {
    "zip": (
        "Each module is a separate file in this skill's `modules/` folder (for example "
        "`modules/{example}.md`). Before answering, open and read the module that matches the request."
    ),
    "chatgpt": (
        "All modules are in the uploaded file `modules.md`, each starting with a heading "
        "`# Module: <name>`. Before answering, find and read the module that matches the request."
    ),
    "universal": (
        "All modules are further down in this text, each starting with a heading "
        "`# Module: <name>`. Before answering, use the module that matches the request."
    ),
}

errors: list[str] = []
warnings: list[str] = []


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n").strip() + "\n"


def apply_edition(text: str, edition: str) -> str:
    """Simple drops the <!-- full-only --> blocks; Full keeps their content."""
    if edition == "full":
        return FULL_ONLY_RE.sub(lambda m: m.group(1), text)
    return re.sub(r"\n{3,}", "\n\n", FULL_ONLY_RE.sub("", text))


def tokens(text: str, chars_per_token: float) -> int:
    return round(len(text) / chars_per_token)


def yaml_quote(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def write_zip(path: Path, files: dict[str, str]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as zf:
        for name in sorted(files):
            info = zipfile.ZipInfo(name, date_time=ZIP_DATE)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, files[name].encode("utf-8"))


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def rel(path: Path) -> str:
    return path.relative_to(DIST_DIR).as_posix()


def zip_entry(path: Path, file_name: str = "") -> dict:
    """A download. `fileName` is the name the browser should save it as: several ways of
    using an AI share one file, and nobody should download a file named "claude" for ChatGPT."""
    return {"type": "zip", "path": rel(path), "sizeBytes": path.stat().st_size, "fileName": file_name or path.name}


def validate(skill_dir: Path, meta: dict, config: dict, domain_ids: set[str], where: str = "") -> None:
    lim = config["limits"]
    sid = meta.get("id", "")
    where = where or f"skills/{skill_dir.name}"
    if sid != skill_dir.name:
        errors.append(f"{where}: id '{sid}' must equal the folder name")
    if not NAME_RE.match(sid) or len(sid) > lim["nameMaxChars"]:
        errors.append(f"{where}: id must be lowercase letters, numbers and hyphens, max {lim['nameMaxChars']} chars")
    for word in lim["reservedNameWords"]:
        if word in sid:
            errors.append(f"{where}: id must not contain '{word}'")
    if len(meta.get("summary", "")) > 125:
        errors.append(f"{where}: summary is {len(meta['summary'])} chars, max 125")
    if meta.get("icon") not in lim["icons"]:
        errors.append(f"{where}: 'icon' must be one of: {', '.join(lim['icons'])}")
    if "notice" in meta and not str(meta["notice"]).strip():
        errors.append(f"{where}: 'notice' is empty (remove it or write it)")
    for field in ("name", "domain", "summary", "description", "trigger", "version", "updated"):
        if not str(meta.get(field, "")).strip():
            errors.append(f"{where}: missing '{field}' in skill.json")
    if len(meta.get("trigger", "")) > lim["descriptionMaxChars"]:
        errors.append(f"{where}: trigger is {len(meta['trigger'])} chars, max {lim['descriptionMaxChars']}")
    if meta.get("domain") not in domain_ids:
        errors.append(f"{where}: domain '{meta.get('domain')}' is not in skills/domains.json")
    examples = meta.get("examples", [])
    if not lim["examplesMin"] <= len(examples) <= lim["examplesMax"]:
        errors.append(f"{where}: needs {lim['examplesMin']}-{lim['examplesMax']} examples, has {len(examples)}")
    made_for = meta.get("madeFor", [])
    if not lim["madeForMin"] <= len(made_for) <= lim["madeForMax"]:
        errors.append(f"{where}: needs {lim['madeForMin']}-{lim['madeForMax']} 'madeFor' items, has {len(made_for)}")
    for item in made_for:
        if len(item) > lim["madeForItemMaxChars"]:
            errors.append(f"{where}: 'madeFor' item is too long ({len(item)} chars, max {lim['madeForItemMaxChars']}): {item}")
    modules = meta.get("modules", [])
    eco = [m for m in modules if in_edition(m, "simple")]
    if not lim["minModules"] <= len(eco) <= lim["maxModules"]:
        errors.append(f"{where}: needs {lim['minModules']}-{lim['maxModules']} Simple modules, has {len(eco)}")
    if len(modules) > lim["maxModulesFull"]:
        errors.append(f"{where}: at most {lim['maxModulesFull']} modules in Full, has {len(modules)}")
    for m in modules:
        if not set(m.get("editions", EDITIONS_ALL)) <= set(EDITIONS_ALL) or not m.get("editions", EDITIONS_ALL):
            errors.append(f"{where}: module '{m.get('id')}' has invalid 'editions'")
    cmds = meta.get("commands")
    if cmds is not None:
        if not lim["commandsMin"] <= len(cmds) <= lim["commandsMax"]:
            errors.append(f"{where}: needs {lim['commandsMin']}-{lim['commandsMax']} commands, has {len(cmds)}")
        for c in cmds:
            if not str(c.get("say", "")).strip() or not str(c.get("does", "")).strip():
                errors.append(f"{where}: each command needs 'say' and 'does'")
    bens = meta.get("benefits")
    if bens is not None:
        if not lim["benefitsMin"] <= len(bens) <= lim["benefitsMax"]:
            errors.append(f"{where}: needs {lim['benefitsMin']}-{lim['benefitsMax']} benefits, has {len(bens)}")
        for b in bens:
            if len(b) > lim["benefitItemMaxChars"]:
                errors.append(f"{where}: benefit too long ({len(b)} chars, max {lim['benefitItemMaxChars']}): {b}")
    seen = set()
    for m in modules:
        mid = m.get("id", "")
        if mid in seen:
            errors.append(f"{where}: module '{mid}' listed twice")
        seen.add(mid)
        if not NAME_RE.match(mid):
            errors.append(f"{where}: module id '{mid}' must be lowercase-with-hyphens")
        if m.get("source") not in ("local", "shared"):
            errors.append(f"{where}: module '{mid}' source must be 'local' or 'shared'")
        if not str(m.get("title", "")).strip():
            errors.append(f"{where}: module '{mid}' has no title (and none in shared/modules/index.json)")
    if not (skill_dir / "manager.md").exists():
        for field in ("role", "answerStyle"):
            if not str(meta.get(field, "")).strip():
                errors.append(f"{where}: no manager.md, so skill.json needs '{field}'")
        for field, low in (("limits", 1), ("whatToKnow", 2)):
            if len(meta.get(field, [])) < low:
                errors.append(f"{where}: no manager.md, so skill.json needs at least {low} '{field}' items")
        for m in modules:
            if not str(m.get("use", "")).strip():
                errors.append(f"{where}: module '{m.get('id')}' needs a 'use' line for the menu")
    cmp_ = meta.get("compare")
    if cmp_ is not None and (not str(cmp_.get("without", "")).strip() or not str(cmp_.get("with", "")).strip()):
        errors.append(f"{where}: 'compare' needs 'without' and 'with'")
    tags = meta.get("tags", [])
    if not isinstance(tags, list) or len(tags) > lim["tagsMax"]:
        errors.append(f"{where}: 'tags' must be a list of at most {lim['tagsMax']} words")


EDITIONS_ALL = ("simple", "full")
full_missing: list[str] = []


def in_edition(module: dict, edition: str) -> bool:
    return edition in module.get("editions", EDITIONS_ALL)


def full_ready(meta: dict) -> bool:
    """Full edition is built only when the skill has its Full content: commands, benefits and the expert toolkit."""
    has_toolkit = any(m["id"] == "expert-toolkit" and m.get("editions") == ["full"] for m in meta.get("modules", []))
    return bool(meta.get("commands")) and bool(meta.get("benefits")) and has_toolkit


def full_extras(meta: dict) -> str:
    lines = ["", "## Quick commands",
             "The user can start a message with one of these shortcuts to get a complete, expert-format result straight away. "
             "Ask only for what is really missing, then deliver the full result.", ""]
    lines += [f"- `{c['say']}` → {c['does']}" for c in meta["commands"]]
    lines += ["", "## Menu",
              "Only when the user writes \"menu\": reply with a one-line welcome, the quick commands above as a short list, "
              "and 3 example requests. Keep it to one screen. Never show it before doing a request.",
              "", "## First-time setup",
              "Only when the user writes \"set up\": ask the questions under \"What to know about the user\" in one short message, "
              "then offer to save the answers (see \"Getting to know the user\"). Never hold back a request to ask them.",
              "", "## Expert quality",
              "For every important or long answer: use the matching template and follow the expert checklist in `expert-toolkit`, apply the field playbook, "
              "avoid the common mistakes listed there, and fix problems before answering. Use them silently: don't show or mention the checklist, "
              "the playbook or the modules unless asked."]
    return "\n".join(lines) + "\n"


def normalize_modules(meta: dict, shared_index: dict) -> None:
    """Shared modules get their title and menu line from shared/modules/index.json unless the skill overrides them."""
    for m in meta.get("modules", []):
        if m.get("source") == "shared":
            info = shared_index.get(m.get("id"), {})
            m.setdefault("title", info.get("title", ""))
            m.setdefault("use", info.get("use", ""))


def generated_manager(meta: dict) -> str:
    """Manager built from skill.json when the skill has no manager.md (most skills)."""
    lines = [f"# {meta['name']}", "", meta["role"].strip(), "", "{{CORE_RULES}}", "",
             f"## {meta.get('limitsTitle', 'Limits')}"]
    lines += [f"- {x}" for x in meta["limits"]]
    lines += ["", "## What to know about the user"] + [f"- {x}" for x in meta["whatToKnow"]]
    lines += ["", "{{PERSONALIZATION}}", "", "## About the user", "Nothing saved yet.", "", "## Modules", "{{MODULES_LOCATION}}"]
    for m in meta["modules"]:
        entry = f"- {m['use']} → `{m['id']}`"
        if in_edition(m, "simple"):
            lines.append(entry)
        else:
            lines[-1] += f"<!-- full-only -->\n{entry}<!-- /full-only -->"
    lines += ["", "If a request needs several modules, use each of them. If none fits, help using the rules above.",
              "", "## Answer style", meta["answerStyle"].strip()]
    return "\n".join(lines) + "\n"


def module_path(skill_dir: Path, module: dict) -> Path:
    # A variant reuses its parent's local modules: "_dir" points at the parent's folder.
    base = SHARED_DIR / "modules" if module["source"] == "shared" else Path(module.get("_dir", skill_dir)) / "modules"
    return base / f"{module['id']}.md"


VARIANTS_DIR = ROOT / "variants"
VARIANT_OWN = ("id", "name", "summary", "description", "madeFor", "examples", "role", "benefits", "commands", "compare")
VARIANT_SPECIALTY_MIN_CHARS = 500


def load_variants(parents: dict[str, tuple[Path, dict]], config: dict) -> list[tuple[Path, dict, str]]:
    """variants/<parent-id>.json: specialised skills built on a parent skill.

    A variant writes only what makes it specific (name, texts, role, benefits, a few
    commands, compare, tags and one specialty module). It inherits the parent's domain,
    icon, rules, questions, answer style, notice and every module (incl. the Full
    expert toolkit and playbook). Its own commands come first, then the parent's fill
    the list up to the maximum."""
    out = []
    if not VARIANTS_DIR.exists():
        return out
    lim = config["limits"]
    for f in sorted(VARIANTS_DIR.glob("*.json")):
        pid = f.stem
        where_file = f"variants/{f.name}"
        if pid not in parents:
            errors.append(f"{where_file}: no parent skill '{pid}' in skills/")
            continue
        pdir, parent = parents[pid]
        if (pdir / "manager.md").exists():
            errors.append(f"{where_file}: parent '{pid}' has a hand-written manager.md and cannot have variants")
            continue
        try:
            items = json.loads(read(f))
        except json.JSONDecodeError as e:
            errors.append(f"{where_file}: invalid JSON ({e})")
            continue
        for v in items:
            vid = v.get("id", "?")
            where = f"{where_file}#{vid}"
            missing = [k for k in VARIANT_OWN if not v.get(k)]
            spec = v.get("specialty") or {}
            if missing:
                errors.append(f"{where}: missing {', '.join(missing)}")
                continue
            if not spec.get("title") or not spec.get("use") or len(spec.get("body", "")) < VARIANT_SPECIALTY_MIN_CHARS:
                errors.append(f"{where}: 'specialty' needs title, use and a body of at least {VARIANT_SPECIALTY_MIN_CHARS} characters")
                continue
            meta = json.loads(json.dumps(parent))  # deep copy
            for k in ("tests", "trigger", "try", "hero", "proof"):
                meta.pop(k, None)  # a variant never inherits its parent's try prompt, featured status or test
            meta.update({k: v[k] for k in v if k not in ("specialty", "extraLimits", "extraWhatToKnow")})
            meta["parent"] = pid
            meta["version"] = v.get("version", "1.0.0")
            meta["updated"] = v.get("updated", parent["updated"])
            meta["limits"] = parent.get("limits", []) + v.get("extraLimits", [])
            meta["whatToKnow"] = v.get("extraWhatToKnow", []) + parent.get("whatToKnow", [])
            own_says = {c["say"] for c in v["commands"]}
            meta["commands"] = (v["commands"] + [c for c in parent.get("commands", []) if c["say"] not in own_says])[: lim["commandsMax"]]
            meta["tags"] = list(dict.fromkeys(v.get("tags", []) + parent.get("tags", [])))[: lim["tagsMax"]]
            if not v.get("trigger"):
                trig = f"{v['name']}: {v['description']} Use for {v['name'].lower()} work and questions."
                meta["trigger"] = trig[: lim["descriptionMaxChars"]]
            modules = []
            for m in parent["modules"]:
                m = dict(m)
                if m["source"] == "local":
                    m["_dir"] = str(pdir)
                modules.append(m)
            modules.insert(0, {"id": "specialty", "title": spec["title"], "source": "local",
                               "use": spec["use"], "_body": spec["body"]})
            meta["modules"] = modules
            out.append((SKILLS_DIR / vid, meta, where))
    return out


def render_manager(template: str, partials: dict[str, str], location: str) -> str:
    text = template.replace("{{CORE_RULES}}", partials["core-rules"].strip())
    text = text.replace("{{PERSONALIZATION}}", partials["personalization"].strip())
    text = text.replace("{{MODULES_LOCATION}}", location)
    return text


def module_doc(module: dict, body: str) -> str:
    return f"# Module: {module['id']} ({module['title']})\n\n{body.strip()}\n"


TRY_MAX_CHARS = 2000
# Example requests must work as they are: nothing can be attached in "Try it now".
TRY_ATTACHMENT_WORDS = ("my notes", "this photo", "the photo", "this picture", "attached", "this file", "the file",
                        "this document", "this screenshot", "my draft", "below")
PROOF_FIELDS = ("request", "without", "with", "ai", "date")


def skill_role(meta: dict, skill_dir: Path) -> str:
    """The role sentence: skill.json `role`, or the first paragraph of a hand-written manager."""
    if str(meta.get("role", "")).strip():
        return meta["role"].strip()
    manager = skill_dir / "manager.md"
    if manager.exists():
        for para in read(manager).split("\n\n"):
            para = para.strip()
            if para and not para.startswith("#") and "{{" not in para:
                return para
    return f"You are an expert {meta['name']} assistant."


def try_fields(meta: dict, skill_dir: Path, wrappers: dict, config: dict) -> dict:
    """`try` (every skill), `featured` (only once the blind test is passed), `proof` (only a real,
    recorded test) and `indexable` (CONTRACT section 12)."""
    sid = meta["id"]
    src = meta.get("try") or {}
    mode = src.get("mode", "answer")
    if mode not in wrappers:
        errors.append(f"{sid}: try.mode must be one of {', '.join(wrappers)}")
        return {}
    role = (src.get("role") or skill_role(meta, skill_dir)).strip()
    rules = "\n".join(f"- {r.strip()}" for r in src.get("rules", []) if r.strip())
    template = wrappers[mode].replace("{role}", role)
    template = template.replace("{rules}\n", rules + "\n" if rules else "")
    requests = list(src.get("requests", []))
    hero = meta.get("hero") or {}
    if template.count("{request}") != 1:
        errors.append(f"{sid}: try.template must contain {{request}} exactly once")
    if "{role}" in template or "{rules}" in template:
        errors.append(f"{sid}: try.template has an unfilled placeholder")
    if len(template) > TRY_MAX_CHARS:
        errors.append(f"{sid}: try.template is {len(template)} characters, max {TRY_MAX_CHARS}")
    if hero and len(requests) != 3:
        errors.append(f"{sid}: a featured skill needs exactly 3 try requests, has {len(requests)}")
    for r in requests:
        low = r.lower()
        for w in TRY_ATTACHMENT_WORDS:
            if w in low:
                errors.append(f"{sid}: try request mentions '{w}' but nothing can be attached: {r}")
    out = {"try": {"template": template, "requests": requests, "mode": mode}}
    if hero:
        for k in ("order", "group", "label"):
            if not hero.get(k):
                errors.append(f"{sid}: hero needs '{k}'")
        if hero.get("passed"):  # set only by the owner, after the blind test (DECISIONS 6.29)
            out["featured"] = {"order": hero["order"], "group": hero["group"], "label": hero["label"],
                               "card": hero.get("card") or meta["summary"]}
    proof = meta.get("proof")
    if proof:
        missing = [k for k in PROOF_FIELDS if not str(proof.get(k, "")).strip()]
        if missing:
            errors.append(f"{sid}: proof is missing {', '.join(missing)}")
        else:
            out["proof"] = {k: proof[k] for k in (*PROOF_FIELDS, "extract") if k in proof}
    out["indexable"] = bool(out.get("featured")) or not meta.get("parent")
    return out


_kit_ids: set[str] | None = None


def all_kit_ids() -> set[str]:
    """Ids of every kit in kits/*.json (domain kits can live in their own file)."""
    global _kit_ids
    if _kit_ids is None:
        _kit_ids = set()
        for f in KITS_DIR.glob("*.json"):
            try:
                _kit_ids |= {k.get("id") for k in json.loads(read(f))}
            except json.JSONDecodeError:
                pass
    return _kit_ids


def build_skill(skill_dir: Path, meta: dict, config: dict, partials: dict, templates: dict) -> dict:
    sid = meta["id"]
    cpt = config["charsPerToken"]
    manager_file = skill_dir / "manager.md"
    manager_src = read(manager_file) if manager_file.exists() else generated_manager(meta)

    for ph in PLACEHOLDERS:
        if ph not in manager_src:
            errors.append(f"skills/{sid}/manager.md: missing placeholder {ph}")
    module_src = {}
    for m in meta["modules"]:
        if "_body" in m:  # a variant's specialty module, written inline in variants/*.json
            if f"`{m['id']}`" not in manager_src:
                errors.append(f"{sid}: the menu doesn't mention module `{m['id']}`")
            module_src[m["id"]] = m["_body"].replace("\r\n", "\n").strip() + "\n"
            continue
        p = module_path(skill_dir, m)
        if not p.exists():
            errors.append(f"skills/{sid}: module file not found: {p.relative_to(ROOT).as_posix()}")
            continue
        if f"`{m['id']}`" not in manager_src:
            errors.append(f"skills/{sid}/manager.md: the menu doesn't mention module `{m['id']}`")
        module_src[m["id"]] = read(p)
    if errors:
        return {}

    editions_out = {}
    ready = full_ready(meta)
    # ChatGPT Project instructions depend only on the skill's name: one loose copy per skill
    # (both editions use it), for the website's Copy button. Each Project zip still contains it.
    instructions = templates["chatgpt"].format(name=meta["name"], site=config["siteName"])
    if len(instructions) > config["limits"]["chatgptInstructionsMaxChars"]:
        errors.append(f"{sid}: ChatGPT instructions are {len(instructions)} chars, max {config['limits']['chatgptInstructionsMaxChars']}")
    cg_instructions = DIST_DIR / "skills" / sid / f"{sid}-chatgpt-personal-instructions.txt"
    write_text(cg_instructions, instructions)
    if "full" in config["editions"] and not ready:
        full_missing.append(sid)
    for edition in config["editions"]:
        if edition == "full" and not ready:
            continue
        budget = config["budgets"].get(edition)
        manager_ed = apply_edition(manager_src, edition)
        if edition == "full":
            manager_ed += full_extras(meta)
        ed_modules = [m for m in meta["modules"] if in_edition(m, edition)]
        mods = {m["id"]: module_doc(m, apply_edition(module_src[m["id"]], edition)) for m in ed_modules}

        example = ed_modules[0]["id"]
        mgr_zip = render_manager(manager_ed, partials, MODULES_LOCATION["zip"].format(example=example))
        mgr_chatgpt = render_manager(manager_ed, partials, MODULES_LOCATION["chatgpt"])
        mgr_universal = render_manager(manager_ed, partials, MODULES_LOCATION["universal"])
        for label, text in (("manager", mgr_zip), *mods.items()):
            if "{{" in text:
                errors.append(f"skills/{sid} ({edition}): unresolved placeholder in {label}")

        # Size budget: warnings for us only, never shown to users.
        if budget:
            mt = tokens(mgr_zip, cpt)
            if mt > budget["managerTokens"]:
                warnings.append(f"{sid} ({edition}): manager ~{mt} tokens > {budget['managerTokens']}")
            sizes = sorted((tokens(t, cpt) for t in mods.values()), reverse=True)
            for mid, t in mods.items():
                if tokens(t, cpt) > budget["moduleTokens"]:
                    warnings.append(f"{sid} ({edition}): module {mid} ~{tokens(t, cpt)} tokens > {budget['moduleTokens']}")
            loaded = mt + sum(sizes[: budget["modulesLoadedAtOnce"]])
            if loaded > budget["loadedTokens"]:
                warnings.append(f"{sid} ({edition}): manager + {budget['modulesLoadedAtOnce']} biggest modules ~{loaded} tokens > {budget['loadedTokens']}")

        frontmatter = f"---\nname: {sid}\ndescription: {yaml_quote(meta['trigger'])}\n---\n\n"
        skill_md = frontmatter + mgr_zip
        out = DIST_DIR / "skills" / sid / edition
        base = f"{sid}-{edition}"

        # 1. Claude (and ChatGPT business plans): zip -> <id>/SKILL.md + <id>/modules/
        claude_files = {f"{sid}/SKILL.md": skill_md}
        claude_files.update({f"{sid}/modules/{mid}.md": t for mid, t in mods.items()})
        claude_zip = out / f"{base}-claude.zip"
        write_zip(claude_zip, claude_files)

        # 2. Gemini: SKILL.md at the root of the zip (consumer Gemini app)
        gemini_files = {"SKILL.md": skill_md}
        gemini_files.update({f"modules/{mid}.md": t for mid, t in mods.items()})
        gemini_zip = out / f"{base}-gemini.zip"
        write_zip(gemini_zip, gemini_files)

        # 3a. ChatGPT, personal accounts (Free, Go, Plus, Pro): Project version in ONE zip
        #     (short instructions + manager.md + modules.md). The instructions are also written
        #     as a loose text file so the website can offer a Copy button.
        modules_merged = "\n".join(mods[m["id"]] for m in ed_modules)
        cg_personal_zip = out / f"{base}-chatgpt-personal.zip"
        write_zip(cg_personal_zip, {"instructions.txt": instructions, "manager.md": mgr_chatgpt, "modules.md": modules_merged})
        # 3b. ChatGPT work accounts (Business, Enterprise, Edu) and Codex use the Claude zip:
        #     same layout, so no separate file (fewer hosted files). Only the download name differs.

        # 4. Universal: one text to paste into any AI
        universal = templates["universal"].format(name=meta["name"], site=config["siteName"])
        universal += mgr_universal + "\n---\n\n" + "\n---\n\n".join(mods[m["id"]] for m in ed_modules)
        uni_path = out / f"{base}-universal.txt"
        write_text(uni_path, universal)

        editions_out[edition] = {
            "targets": {
                # Variants = the different ways of using one AI. Some share the same file
                # (only the install steps differ); the order is the order the website offers them.
                "claude": {"variants": {"app": zip_entry(claude_zip), "code": zip_entry(claude_zip)}},
                "gemini": {"variants": {
                    "app": zip_entry(gemini_zip),     # Gemini app (web upload; also usable on phone/Mac)
                    "chrome": zip_entry(gemini_zip),  # Gemini in Chrome (chrome://skills)
                    "cli": zip_entry(claude_zip, f"{base}-gemini-cli.zip"),  # Gemini CLI: folder layout, unzip into ~/.gemini/skills/
                }},
                "chatgpt": {
                    "variants": {
                        "personal": {
                            "type": "chatgpt-project",
                            "path": rel(cg_personal_zip),
                            "sizeBytes": cg_personal_zip.stat().st_size,
                            "fileName": cg_personal_zip.name,
                            "instructions": rel(cg_instructions),
                        },
                        "work": zip_entry(claude_zip, f"{base}-chatgpt-work.zip"),
                        "codex": zip_entry(claude_zip, f"{base}-codex.zip"),  # Codex CLI / app / IDE: unzip into ~/.agents/skills/
                    }
                },
                "universal": {"type": "text", "path": rel(uni_path), "sizeBytes": uni_path.stat().st_size, "fileName": uni_path.name},
            },
            "modules": [m["title"] for m in ed_modules],
        }
        print(f"  {sid} ({edition}): manager ~{tokens(mgr_zip, cpt)} tokens, "
              f"{len(mods)} modules ~{sum(tokens(t, cpt) for t in mods.values())} tokens, "
              f"universal ~{tokens(universal, cpt)} tokens")

    entry = {
        "id": sid,
        "name": meta["name"],
        "domain": meta["domain"],
        "icon": meta["icon"],
        "summary": meta["summary"],
        "description": meta["description"],
        "madeFor": meta["madeFor"],
        "examples": meta["examples"],
        # What the website shows describes the strongest edition available (Full when built).
        "modules": [m["title"] for m in meta["modules"] if ready or in_edition(m, "simple")],
        "version": meta["version"],
        "updated": meta["updated"],
        "editions": editions_out,
    }
    kit_id = f"{meta['domain']}-kit"
    if kit_id in all_kit_ids():
        entry["kit"] = kit_id  # the starter kit of this skill's field ("See starter kit" link)
    if meta.get("compare"):  # "without vs with" contrast shown on the skill page
        entry["compare"] = meta["compare"]
    if ready:  # Full edition selling points
        entry["benefits"] = meta["benefits"]
        entry["commands"] = meta["commands"]
    if meta.get("parent"):  # a specialised version of this broader skill (variants/<parent>.json)
        entry["parent"] = meta["parent"]
    if meta.get("tags"):  # extra search words (tools, specialities), e.g. "SolidWorks"
        entry["tags"] = meta["tags"]
    if meta.get("notice"):  # shown on the skill page of sensitive skills (e.g. finance)
        entry["notice"] = meta["notice"]
    entry.update(try_fields(meta, skill_dir, templates["try"], config))
    return entry


def main() -> int:
    config = json.loads(read(BUILD_DIR / "config.json"))
    domains = json.loads(read(SKILLS_DIR / "domains.json"))
    domain_ids = {d["id"] for d in domains}
    for d in domains:
        if d.get("icon") not in config["limits"]["icons"]:
            errors.append(f"skills/domains.json: domain '{d['id']}' has an unknown icon '{d.get('icon')}'")
    partials = {p.stem: read(p) for p in (SHARED_DIR / "partials").glob("*.md")}
    for needed in ("core-rules", "personalization"):
        if needed not in partials:
            errors.append(f"shared/partials/{needed}.md is missing")
    templates = {
        "chatgpt": read(BUILD_DIR / "templates" / "chatgpt-instructions.txt"),
        "universal": read(BUILD_DIR / "templates" / "universal-header.txt") + "\n",
        "try": json.loads(read(BUILD_DIR / "templates" / "try-wrapper.json")),
    }

    skill_dirs = [d for d in SKILLS_DIR.iterdir() if d.is_dir() and (d / "skill.json").exists()]

    index_file = SHARED_DIR / "modules" / "index.json"
    shared_index = json.loads(read(index_file)) if index_file.exists() else {}
    metas = []
    for d in skill_dirs:
        meta = json.loads(read(d / "skill.json"))
        normalize_modules(meta, shared_index)
        validate(d, meta, config, domain_ids)
        metas.append((d, meta))
    parents = {d.name: (d, meta) for d, meta in metas}
    for d, meta, where in load_variants(parents, config):
        if meta["id"] in parents or any(meta["id"] == m["id"] for _, m in metas):
            errors.append(f"{where}: id '{meta['id']}' is already used by another skill")
            continue
        validate(d, meta, config, domain_ids, where)
        metas.append((d, meta))
    # Catalog order: by domain (order of domains.json), then skillOrder, then name.
    domain_pos = {d["id"]: i for i, d in enumerate(domains)}
    order = {sid: i for i, sid in enumerate(config["skillOrder"])}
    # A variant is listed right after its parent.
    def sort_key(dm):
        base = dm[1].get("parent") or dm[0].name
        return (domain_pos.get(dm[1].get("domain"), len(domain_pos)), order.get(base, len(order)),
                base, bool(dm[1].get("parent")), dm[0].name)
    metas.sort(key=sort_key)
    if errors:
        return report()
    if CHECK_ONLY:
        return check_only(metas, config, domain_ids)

    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir()

    print(f"Building {len(metas)} skills, editions: {', '.join(config['editions'])}")
    skills_out = [build_skill(d, meta, config, partials, templates) for d, meta in metas]
    if errors:
        return report()

    kits_out = build_kits(config, domain_ids, {s["id"]: s["domain"] for s in skills_out})
    guides_out = build_guides(config)
    if errors:
        return report()
    print(f"Built {len(kits_out)} kits and {len(guides_out)} guides")

    used_domains = {s["domain"] for s in skills_out}
    catalog = {
        "schemaVersion": 1,
        "generatedAt": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        # Latest update date of anything on the site: shown only in the footer.
        "lastUpdated": max([s["updated"] for s in skills_out] + [k["updated"] for k in kits_out]),
        "domains": [d for d in domains if d["id"] in used_domains],
        "skills": skills_out,
        "kits": kits_out,
        "guides": guides_out,
    }
    write_text(DIST_DIR / "catalog.json", json.dumps(catalog, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote dist/catalog.json with {len(skills_out)} skills")
    write_split_catalog(catalog)

    write_text(SKILLS_DIR / "CATALOG.md", catalog_overview(catalog))
    print("Wrote skills/CATALOG.md")

    # The website can only serve files inside website/, so it gets its own copy of dist/.
    if WEBSITE_DIR.exists():
        if WEBSITE_COPY.exists():
            shutil.rmtree(WEBSITE_COPY)
        shutil.copytree(DIST_DIR, WEBSITE_COPY)
        print("Copied dist/ to website/dist/")
        if not run_page_builder():
            return 1
    return report()


RULE_SECTIONS = (
    ("aboutMe", "ABOUT ME"),
    ("style", "HOW I WANT YOU TO ANSWER"),
    ("formats", "FORMATS I USE"),
    ("always", "ALWAYS"),
    ("never", "NEVER"),
    ("askFirst", "ASK ME FIRST ONLY WHEN"),
)

HOW_TO_USE = """HOW TO USE THIS KIT: {name}
{line}

What it is: ready-made rules that shape how your AI answers you, so you don't have to repeat them in every chat.

FASTEST WAY: open personalize-prompt.txt, paste it into your AI and answer its questions for 2 minutes. It writes your personal rules for you, then you paste them (step 2).

Or do it by hand:
1. Open the file rules.txt and replace everything in [square brackets] with your own details.
2. Paste the text where your AI keeps standing instructions:
   - in the AI's custom instructions or personalization settings, or
   - in its memory ("please remember this"), or
   - in the instructions of a Project (best for one subject or job).
3. Optional: the files in the templates folder are ready-made formats. Upload them to a Project, or paste one into a chat when you need it.
4. Start a new chat and test it with a normal request. Adjust the wording until the answers feel right.

Tips
- Keep only the rules you really want. Fewer, clearer rules work better than a long list.
- Never put passwords, bank details or other secrets in these rules.
- Settings menus change from time to time: look for words like custom instructions, personalization, memory or project instructions.
"""


def validate_kit(kit: dict, config: dict, domain_ids: set[str], seen: set[str]) -> None:
    lim = config["limits"]
    kid = kit.get("id", "?")
    where = f"kits/{kid}"
    if kid in seen:
        errors.append(f"{where}: duplicate kit id")
    seen.add(kid)
    if not NAME_RE.match(kid):
        errors.append(f"{where}: id must be lowercase-with-hyphens")
    for field in ("name", "group", "icon", "headline", "summary", "description", "before", "after"):
        if not str(kit.get(field, "")).strip():
            errors.append(f"{where}: missing '{field}'")
    if len(kit.get("headline", "")) > 80:
        errors.append(f"{where}: headline is {len(kit['headline'])} chars, max 80")
    if len(kit.get("summary", "")) > 125:
        errors.append(f"{where}: summary is {len(kit['summary'])} chars, max 125")
    if not 2 <= len(kit.get("benefits", [])) <= 3:
        errors.append(f"{where}: 'benefits' needs 2-3 authored items (the build adds 2 more)")
    for b in kit.get("benefits", []):
        if len(b) > lim["benefitItemMaxChars"]:
            errors.append(f"{where}: benefit too long ({len(b)} chars): {b}")
    if kit.get("group") != "general" and kit.get("group") not in domain_ids:
        errors.append(f"{where}: group must be 'general' or a domain id")
    if kit.get("icon") not in lim["icons"]:
        errors.append(f"{where}: unknown icon '{kit.get('icon')}'")
    made = kit.get("madeFor", [])
    if not lim["madeForMin"] <= len(made) <= lim["madeForMax"] or any(len(x) > lim["madeForItemMaxChars"] for x in made):
        errors.append(f"{where}: 'madeFor' needs {lim['madeForMin']}-{lim['madeForMax']} items of at most {lim['madeForItemMaxChars']} characters")
    changes = kit.get("changes", [])
    if not 3 <= len(changes) <= 6:
        errors.append(f"{where}: 'changes' (what it changes in the answers) needs 3-6 items")
    rules = kit.get("rules", {})
    if not rules.get("aboutMe") or sum(1 for k, _ in RULE_SECTIONS if rules.get(k)) < 3:
        errors.append(f"{where}: rules need 'aboutMe' and at least 2 other sections")
    text = render_rules(kit)
    if len(text) > lim["kitRulesMaxChars"]:
        errors.append(f"{where}: rules text is {len(text)} characters, max {lim['kitRulesMaxChars']} (standing instructions have small limits)")
    for tpl in kit.get("templates", []):
        if not NAME_RE.match(tpl.get("id", "")) or not tpl.get("title") or not tpl.get("body"):
            errors.append(f"{where}: each template needs id, title and body")


def render_rules(kit: dict) -> str:
    rules = kit["rules"]
    parts = []
    for key, title in RULE_SECTIONS:
        items = rules.get(key)
        if items:
            parts.append(title + "\n" + "\n".join(f"- {x}" for x in items))
    return "\n\n".join(parts) + "\n"


def personalize_prompt(kit: dict, rules_text: str) -> str:
    items: list[str] = []
    for m in re.findall(r"\[([^\]]+)\]", rules_text):
        m = m.strip()
        if m and m not in items:
            items.append(m)
    points = "\n".join(f"- {x}" for x in items[:12]) or "- who I am, what I do and how I want you to answer"
    return (f"I want you to write my personal AI rules for: {kit['name']}.\n\n"
            "Step 1. Interview me, ONE question at a time, in plain language (at most 8 questions). "
            "Skip anything I already told you. Cover these points:\n"
            f"{points}\n\n"
            "Step 2. When you have enough, write my rules in exactly the format below, in my language, "
            "under 1,500 characters, with my real answers instead of the [brackets]:\n\n"
            f"{rules_text}\n"
            "Step 3. Ask me if I want any change, then give me the final text, ready to paste into my AI's custom instructions or memory.\n\n"
            "Start now with your first question.\n")


def build_kits(config: dict, domain_ids: set[str], skill_domains: dict[str, str]) -> list[dict]:
    kits = []
    for f in sorted(KITS_DIR.glob("*.json")):
        kits += json.loads(read(f))
    seen: set[str] = set()
    for kit in kits:
        validate_kit(kit, config, domain_ids, seen)
    if errors:
        return []
    out = []
    for kit in kits:
        kid = kit["id"]
        base = DIST_DIR / "kits" / kid
        rules_text = render_rules(kit)
        files = {
            f"{kid}-kit/HOW-TO-USE.txt": HOW_TO_USE.format(name=kit["name"], line="=" * (len(kit["name"]) + 18)),
            f"{kid}-kit/rules.txt": rules_text,
            f"{kid}-kit/personalize-prompt.txt": personalize_prompt(kit, rules_text),
        }
        for tpl in kit.get("templates", []):
            files[f"{kid}-kit/templates/{tpl['id']}.md"] = f"# {tpl['title']}\n\n{tpl['body'].strip()}\n"
        zip_path = base / f"{kid}-kit.zip"
        write_zip(zip_path, files)
        rules_path = base / f"{kid}-kit-rules.txt"
        write_text(rules_path, rules_text)
        personalize_text = files[f"{kid}-kit/personalize-prompt.txt"]
        personalize_path = base / f"{kid}-kit-personalize-prompt.txt"
        write_text(personalize_path, personalize_text)
        tpl_titles = [t["title"] for t in kit.get("templates", [])]
        n_tpl = len(tpl_titles)
        benefits = list(kit["benefits"]) + [
            f"Ready-made templates included: {', '.join(tpl_titles)}" if n_tpl else "Ready-to-paste rules you can edit in a minute",
            "Personalize in 2 minutes: your AI interviews you and writes your own rules",
        ]
        includes = [f"Ready-to-paste rules ({len(rules_text)} characters, easy to edit)"]
        if n_tpl:
            includes.append(f"{n_tpl} ready-made template{'s' if n_tpl > 1 else ''}: " + ", ".join(tpl_titles))
        includes += ["A 2-minute personalization prompt: your AI interviews you and writes your rules", "A short how-to"]
        out.append({
            "id": kid,
            "name": kit["name"],
            "group": kit["group"],
            "icon": kit["icon"],
            "headline": kit["headline"],
            "summary": kit["summary"],
            "description": kit["description"],
            "madeFor": kit["madeFor"],
            "changes": kit["changes"],
            "benefits": benefits,
            "before": kit["before"],
            "after": kit["after"],
            "includes": includes,
            "updated": kit.get("updated", "2026-12-21"),
            "skills": [sid for sid, dom in skill_domains.items() if dom == kit["group"]] if kit["group"] != "general" else [],
            "templates": tpl_titles,
            "download": zip_entry(zip_path),
            "rules": {"type": "text", "path": rel(rules_path), "chars": len(rules_text)},
            # Loose copy of the 2-minute personalization prompt, for a one-click Copy on the kit page.
            "personalize": {"type": "text", "path": rel(personalize_path), "chars": len(personalize_text)},
        })
    return out


def inline_html(text: str) -> str:
    s = html.escape(text, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", s)


def plain(text: str) -> str:
    return re.sub(r"`(.+?)`", r"\1", re.sub(r"\*\*(.+?)\*\*", r"\1", text))


def guide_blocks(md: str) -> list[dict]:
    """Small markdown subset -> flat blocks: h2, h3, p, ul, ol, tip. Inline: **bold** and `code`."""
    blocks: list[dict] = []
    para: list[str] = []
    items: list[str] = []
    kind = ""

    def flush() -> None:
        nonlocal para, items, kind
        if para:
            text = " ".join(para)
            blocks.append({"type": "p", "text": plain(text), "html": inline_html(text)})
        if items:
            blocks.append({"type": kind, "items": [plain(i) for i in items], "itemsHtml": [inline_html(i) for i in items]})
        para, items, kind = [], [], ""

    for raw in md.split("\n"):
        line = raw.rstrip()
        if not line.strip():
            flush()
        elif line.startswith("## ") or line.startswith("### "):
            flush()
            level = "h2" if line.startswith("## ") else "h3"
            text = line.split(" ", 1)[1]
            blocks.append({"type": level, "text": plain(text), "html": inline_html(text)})
        elif line.startswith("> "):
            flush()
            text = line[2:]
            blocks.append({"type": "tip", "text": plain(text), "html": inline_html(text)})
        elif re.match(r"^- ", line):
            if kind != "ul":
                flush(); kind = "ul"
            items.append(line[2:])
        elif re.match(r"^\d+\. ", line):
            if kind != "ol":
                flush(); kind = "ol"
            items.append(re.sub(r"^\d+\. ", "", line))
        else:
            if kind:
                flush()
            para.append(line.strip())
    flush()
    return blocks


def build_guides(config: dict) -> list[dict]:
    meta_file = GUIDES_DIR / "guides.json"
    if not meta_file.exists():
        return []
    metas = json.loads(read(meta_file))
    out = []
    for g in metas:
        gid = g.get("id", "?")
        md_file = GUIDES_DIR / f"{gid}.md"
        if not md_file.exists():
            errors.append(f"guides/{gid}.md is missing")
            continue
        if g.get("icon") not in config["limits"]["icons"]:
            errors.append(f"guides/{gid}: unknown icon '{g.get('icon')}'")
        for field in ("title", "summary"):
            if not str(g.get(field, "")).strip():
                errors.append(f"guides/{gid}: missing '{field}'")
        blocks = guide_blocks(read(md_file))
        if not any(b["type"] == "h2" for b in blocks):
            errors.append(f"guides/{gid}.md: needs at least one '## ' section")
        words = sum(len((b.get("text") or " ".join(b.get("items", []))).split()) for b in blocks)
        path = DIST_DIR / "guides" / f"{gid}.json"
        write_text(path, json.dumps({"id": gid, "title": g["title"], "summary": g["summary"], "blocks": blocks}, indent=2, ensure_ascii=False) + "\n")
        out.append({"id": gid, "title": g["title"], "summary": g["summary"], "icon": g["icon"],
                    "readingMinutes": max(1, round(words / 200)), "path": rel(path)})
        print(f"  guide {gid}: {words} words")
    return out


def catalog_overview(catalog: dict) -> str:
    """Human-readable summary of every skill, written to skills/CATALOG.md."""
    def cell(text: str) -> str:
        return text.replace("|", "/").replace("\n", " ")

    skills = catalog["skills"]
    lines = [
        "# Skills catalog",
        "",
        "*Generated by `python build/build.py` from the skills' `skill.json` files. Don't edit by hand: change the skills and rebuild.*",
        "",
        f"**{len(skills)} skills in {len(catalog['domains'])} domains.** "
        "⚠️ = sensitive skill with a notice shown at the end of its page.",
        "",
        "## Domains",
        "",
    ]
    for d in catalog["domains"]:
        n = sum(1 for s in skills if s["domain"] == d["id"])
        anchor = re.sub(r"[^a-z0-9 -]", "", d["name"].lower()).replace(" ", "-")
        lines.append(f"- [{d['name']}](#{anchor}) ({n})")
    for d in catalog["domains"]:
        lines += ["", f"## {d['name']}", "", "| Skill | What it does | Made for | Modules |", "|---|---|---|---|"]
        for s in (s for s in skills if s["domain"] == d["id"]):
            name = f"**{cell(s['name'])}**{' ⚠️' if s.get('notice') else ''}<br>`{s['id']}`"
            lines.append(f"| {name} | {cell(s['summary'])} | {cell(', '.join(s['madeFor']))} | {cell(', '.join(s['modules']))} |")
    kits = catalog.get("kits", [])
    if kits:
        lines += ["", "## Starter kits", "", "Rules and templates to keep in the AI's memory or a Project.", "",
                  "| Kit | Group | What it changes |", "|---|---|---|"]
        names = {d["id"]: d["name"] for d in catalog["domains"]}
        for k in kits:
            group = "General (everyone)" if k["group"] == "general" else names.get(k["group"], k["group"])
            lines.append(f"| **{cell(k['name'])}**<br>`{k['id']}` | {cell(group)} | {cell('; '.join(k['changes']))} |")
    guides = catalog.get("guides", [])
    if guides:
        lines += ["", "## Guides (read-only pages)", "", "| Guide | Summary | Reading time |", "|---|---|---|"]
        for g in guides:
            lines.append(f"| **{cell(g['title'])}**<br>`{g['id']}` | {cell(g['summary'])} | {g['readingMinutes']} min |")
    return "\n".join(lines) + "\n"


CHECK_ONLY = "--check" in sys.argv[1:]
PAGE_BUILDER = WEBSITE_DIR / "tools" / "build_pages.py"  # written by the website session (DECISIONS 6.30)


def run_page_builder() -> bool:
    """Run the website session's page generator if it exists; stop the build clearly if it fails."""
    if not PAGE_BUILDER.exists():
        print(f"No {PAGE_BUILDER.relative_to(ROOT).as_posix()} yet: skill, field and kit pages not generated.")
        return True
    import subprocess
    print(f"Running {PAGE_BUILDER.relative_to(ROOT).as_posix()} ...")
    result = subprocess.run([sys.executable, str(PAGE_BUILDER)], cwd=str(ROOT))
    if result.returncode != 0:
        print(f"ERROR: {PAGE_BUILDER.relative_to(ROOT).as_posix()} failed (exit code {result.returncode}). "
              "dist/ and website/dist/ are written, but the pages are not up to date. Fix the page builder and run the build again.")
        return False
    return True


def check_only(metas: list, config: dict, domain_ids: set[str]) -> int:
    """`python build/build.py --check`: validate everything, write nothing (safe to run in parallel)."""
    for d, meta in metas:
        for m in meta["modules"]:
            if "_body" not in m and not module_path(d, m).exists():
                errors.append(f"{meta['id']}: module file not found: {module_path(d, m).relative_to(ROOT).as_posix()}")
    kits = []
    for f in sorted(KITS_DIR.glob("*.json")):
        try:
            kits += json.loads(read(f))
        except json.JSONDecodeError as e:
            errors.append(f"kits/{f.name}: invalid JSON ({e})")
    seen: set[str] = set()
    for kit in kits:
        validate_kit(kit, config, domain_ids, seen)
    for dom in sorted({meta["domain"] for _, meta in metas}):
        if f"{dom}-kit" not in seen:
            warnings.append(f"domain '{dom}' has no starter kit '{dom}-kit'")
        if not (SHARED_DIR / "modules" / f"playbook-{dom}.md").exists():
            warnings.append(f"domain '{dom}' has no shared module playbook-{dom}.md")
    wrappers = json.loads(read(BUILD_DIR / "templates" / "try-wrapper.json"))
    for d, meta in metas:
        if not full_ready(meta):
            full_missing.append(meta["id"])
        try_fields(meta, d, wrappers, config)
    print(f"Checked {len(metas)} skills and {len(kits)} kits (nothing written).")
    return report()


def write_split_catalog(catalog: dict) -> None:
    """Light files for the website: meta.json (footer date, counts), catalog-index.json (lists and
    search) and one skills/<id>/page.json per skill (everything a skill page needs)."""
    skills = catalog["skills"]
    meta = {
        "schemaVersion": 1,
        "generatedAt": catalog["generatedAt"],
        "lastUpdated": catalog["lastUpdated"],
        "counts": {"skills": len(skills), "domains": len(catalog["domains"]),
                   "kits": len(catalog["kits"]), "guides": len(catalog["guides"])},
    }
    write_text(DIST_DIR / "meta.json", json.dumps(meta, indent=2, ensure_ascii=False) + "\n")
    index_skills = []
    for s in skills:
        page = DIST_DIR / "skills" / s["id"] / "page.json"
        write_text(page, json.dumps(s, indent=2, ensure_ascii=False) + "\n")
        light = {k: s[k] for k in ("id", "name", "domain", "icon", "summary", "madeFor") if k in s}
        for k in ("tags", "parent", "kit", "notice", "featured"):
            if s.get(k):
                light[k] = s[k] if k != "notice" else True
        light["indexable"] = s.get("indexable", True)
        light["editions"] = list(s["editions"])
        light["page"] = rel(page)
        index_skills.append(light)
    index = {
        "schemaVersion": 1,
        "generatedAt": catalog["generatedAt"],
        "lastUpdated": catalog["lastUpdated"],
        "domains": catalog["domains"],
        "skills": index_skills,
        "kits": catalog["kits"],
        "guides": catalog["guides"],
    }
    write_text(DIST_DIR / "catalog-index.json", json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n")
    size = (DIST_DIR / "catalog-index.json").stat().st_size
    print(f"Wrote dist/meta.json, dist/catalog-index.json ({size // 1024} KB) and {len(skills)} skills/<id>/page.json")


def report() -> int:
    if full_missing:
        print(f"FULL EDITION NOT YET WRITTEN for {len(full_missing)} skill(s): {', '.join(full_missing[:12])}{' …' if len(full_missing) > 12 else ''}")
    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR: {e}")
    if errors:
        print(f"Build failed with {len(errors)} error(s).")
        return 1
    print("Build OK." + (f" {len(warnings)} warning(s)." if warnings else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
