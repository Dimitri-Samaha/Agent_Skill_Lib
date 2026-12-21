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
    """Economic drops the <!-- full-only --> blocks; Full keeps their content."""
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


def zip_entry(path: Path) -> dict:
    return {"type": "zip", "path": rel(path), "sizeBytes": path.stat().st_size}


def validate(skill_dir: Path, meta: dict, config: dict, domain_ids: set[str]) -> None:
    lim = config["limits"]
    sid = meta.get("id", "")
    where = f"skills/{skill_dir.name}"
    if sid != skill_dir.name:
        errors.append(f"{where}: id '{sid}' must equal the folder name")
    if not NAME_RE.match(sid) or len(sid) > lim["nameMaxChars"]:
        errors.append(f"{where}: id must be lowercase letters, numbers and hyphens, max {lim['nameMaxChars']} chars")
    for word in lim["reservedNameWords"]:
        if word in sid:
            errors.append(f"{where}: id must not contain '{word}'")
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
    if not lim["minModules"] <= len(modules) <= lim["maxModules"]:
        errors.append(f"{where}: needs {lim['minModules']}-{lim['maxModules']} modules, has {len(modules)}")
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
    tags = meta.get("tags", [])
    if not isinstance(tags, list) or len(tags) > lim["tagsMax"]:
        errors.append(f"{where}: 'tags' must be a list of at most {lim['tagsMax']} words")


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
    lines += [f"- {m['use']} → `{m['id']}`" for m in meta["modules"]]
    lines += ["", "If a request needs several modules, use each of them. If none fits, help using the rules above.",
              "", "## Answer style", meta["answerStyle"].strip()]
    return "\n".join(lines) + "\n"


def module_path(skill_dir: Path, module: dict) -> Path:
    base = SHARED_DIR / "modules" if module["source"] == "shared" else skill_dir / "modules"
    return base / f"{module['id']}.md"


def render_manager(template: str, partials: dict[str, str], location: str) -> str:
    text = template.replace("{{CORE_RULES}}", partials["core-rules"].strip())
    text = text.replace("{{PERSONALIZATION}}", partials["personalization"].strip())
    text = text.replace("{{MODULES_LOCATION}}", location)
    return text


def module_doc(module: dict, body: str) -> str:
    return f"# Module: {module['id']} ({module['title']})\n\n{body.strip()}\n"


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
    for edition in config["editions"]:
        budget = config["budgets"].get(edition)
        manager_ed = apply_edition(manager_src, edition)
        mods = {m["id"]: module_doc(m, apply_edition(module_src[m["id"]], edition)) for m in meta["modules"]}

        example = meta["modules"][0]["id"]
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
        instructions = templates["chatgpt"].format(name=meta["name"], site=config["siteName"])
        if len(instructions) > config["limits"]["chatgptInstructionsMaxChars"]:
            errors.append(f"{sid}: ChatGPT instructions are {len(instructions)} chars, max {config['limits']['chatgptInstructionsMaxChars']}")
        modules_merged = "\n".join(mods[m["id"]] for m in meta["modules"])
        cg_personal_zip = out / f"{base}-chatgpt-personal.zip"
        write_zip(cg_personal_zip, {"instructions.txt": instructions, "manager.md": mgr_chatgpt, "modules.md": modules_merged})
        cg_instructions = out / f"{base}-chatgpt-personal-instructions.txt"
        write_text(cg_instructions, instructions)

        # 3b. ChatGPT, work accounts (Business, Enterprise, Edu): real skill, same layout as Claude
        cg_work_zip = out / f"{base}-chatgpt-work.zip"
        write_zip(cg_work_zip, claude_files)

        # 4. Universal: one text to paste into any AI
        universal = templates["universal"].format(name=meta["name"], site=config["siteName"])
        universal += mgr_universal + "\n---\n\n" + "\n---\n\n".join(mods[m["id"]] for m in meta["modules"])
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
                    "cli": zip_entry(claude_zip),     # Gemini CLI: needs the folder layout, to unzip into ~/.gemini/skills/
                }},
                "chatgpt": {
                    "variants": {
                        "personal": {
                            "type": "chatgpt-project",
                            "path": rel(cg_personal_zip),
                            "sizeBytes": cg_personal_zip.stat().st_size,
                            "instructions": rel(cg_instructions),
                        },
                        "work": zip_entry(cg_work_zip),
                        "codex": zip_entry(cg_work_zip),  # Codex CLI / app / IDE: unzip into ~/.agents/skills/
                    }
                },
                "universal": {"type": "text", "path": rel(uni_path), "sizeBytes": uni_path.stat().st_size},
            }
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
        "modules": [m["title"] for m in meta["modules"]],
        "version": meta["version"],
        "updated": meta["updated"],
        "editions": editions_out,
    }
    if meta.get("tags"):  # extra search words (tools, specialities), e.g. "SolidWorks"
        entry["tags"] = meta["tags"]
    if meta.get("notice"):  # shown on the skill page of sensitive skills (e.g. finance)
        entry["notice"] = meta["notice"]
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
    # Catalog order: by domain (order of domains.json), then skillOrder, then name.
    domain_pos = {d["id"]: i for i, d in enumerate(domains)}
    order = {sid: i for i, sid in enumerate(config["skillOrder"])}
    metas.sort(key=lambda dm: (domain_pos.get(dm[1].get("domain"), len(domain_pos)),
                               order.get(dm[0].name, len(order)), dm[0].name))
    if errors:
        return report()

    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir()

    print(f"Building {len(metas)} skills, editions: {', '.join(config['editions'])}")
    skills_out = [build_skill(d, meta, config, partials, templates) for d, meta in metas]
    if errors:
        return report()

    used_domains = {s["domain"] for s in skills_out}
    catalog = {
        "schemaVersion": 1,
        "generatedAt": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "domains": [d for d in domains if d["id"] in used_domains],
        "skills": skills_out,
    }
    write_text(DIST_DIR / "catalog.json", json.dumps(catalog, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote dist/catalog.json with {len(skills_out)} skills")

    write_text(SKILLS_DIR / "CATALOG.md", catalog_overview(catalog))
    print("Wrote skills/CATALOG.md")

    # The website can only serve files inside website/, so it gets its own copy of dist/.
    if WEBSITE_DIR.exists():
        if WEBSITE_COPY.exists():
            shutil.rmtree(WEBSITE_COPY)
        shutil.copytree(DIST_DIR, WEBSITE_COPY)
        print("Copied dist/ to website/dist/")
    return report()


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
    return "\n".join(lines) + "\n"


def report() -> int:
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
