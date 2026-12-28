"""Generate website/mock-dist/: a fake dist/ folder that follows CONTRACT.md.

The site now reads the real skills (/dist/). The mock stays as a test fixture for states the real data
doesn't have: two skills with only the Simple edition (so Full shows "Not available"), a Full edition
with two ways of using an AI left out, a notice, and one kit. Try it by setting dataBaseUrl to
"/mock-dist/" in js/config.js.
Run from anywhere:  python website/tools/make_mock_dist.py
It deletes and recreates website/mock-dist/.
"""

import json
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "mock-dist"

MOCK_NOTE = "MOCK FILE: placeholder made for testing the website. Not a real skill."

DOMAINS = [
    {"id": "education", "name": "Education", "icon": "book"},
    {"id": "food", "name": "Restaurants & food", "icon": "utensils"},
    {"id": "communication", "name": "Writing & email", "icon": "mail"},
]

SKILLS = [
    {
        "id": "teacher",
        "name": "Teacher",
        "domain": "education",
        "icon": "book",
        "madeFor": ["Primary and secondary teachers", "Tutors and trainers", "Parents who homeschool"],
        "summary": "Plan lessons, give feedback on student work and write to parents.",
        "description": (
            "Helps teachers prepare lessons, write clear and kind feedback on student work, "
            "and draft messages to parents. It adapts to the age of your students and the subject you teach."
        ),
        "examples": [
            "Plan a 45-minute lesson on fractions for 10-year-olds",
            "Write feedback for this student essay",
            "Draft a message to parents about a missed assignment",
        ],
        "modules": ["Lesson planning", "Grading feedback", "Parent communication", "Email writing"],
        "editions": ["full", "simple"],
        "kit": "education-kit",
        "compare": {
            "without": "MOCK: a generic lesson that ignores your students' age and your time.",
            "with": "MOCK: a ready lesson with timing, activities and an exit ticket.",
        },
        "benefits": [
            "MOCK: lessons fit your students' age and your time, without explaining it each time",
            "MOCK: shortcuts give a ready lesson plan or quiz in one message",
            "MOCK: every answer is checked against a teacher's checklist",
        ],
        "commands": [
            {"say": "Lesson plan: [topic], [age], [minutes]", "does": "MOCK: a complete lesson with timing and activities"},
            {"say": "Quiz: [topic], [number of questions]", "does": "MOCK: a quiz with answers"},
            {"say": "Feedback: [paste the student's work]", "does": "MOCK: kind, clear feedback with next steps"},
        ],
    },
    {
        "id": "maths-teacher",
        "name": "Maths Teacher",
        "domain": "education",
        "icon": "book",
        "parent": "teacher",
        "kit": "education-kit",
        "madeFor": ["Maths teachers"],
        "summary": "MOCK: a specialised version of Teacher, for maths lessons.",
        "description": "MOCK: a specialised skill (it has a parent), made for testing the website.",
        "examples": ["Plan a lesson on fractions"],
        "modules": ["Maths lessons"],
        "editions": ["simple"],
    },
    {
        "id": "restaurant",
        "name": "Restaurant",
        "domain": "food",
        "icon": "utensils",
        "madeFor": ["Restaurant owners", "Chefs and kitchen managers", "Cafe and bar teams"],
        "notice": "MOCK NOTICE: shown on sensitive skills. This one is only here to test the notice box.",
        "summary": "Write menus, answer reviews and plan your week in the kitchen.",
        "description": (
            "Helps restaurant owners and managers write menu descriptions, reply to online reviews "
            "and plan staff, stock and specials for the week."
        ),
        "examples": [
            "Write a short, tasty description for our new mushroom risotto",
            "Reply politely to this 2-star review about slow service",
            "Plan next week's specials using what's left in stock",
        ],
        "modules": ["Menu writing", "Review replies", "Weekly planning", "Email writing"],
        "editions": ["simple"],
    },
    {
        "id": "email-writer",
        "name": "Email Writer",
        "domain": "communication",
        "icon": "mail",
        "madeFor": ["Anyone who writes a lot of emails", "People writing in a second language"],
        "summary": "Write clear, polite emails in the right tone, fast.",
        "description": (
            "Turns a few notes into a ready-to-send email. It can make a message shorter, "
            "warmer or more formal, and helps with replies to difficult emails."
        ),
        "examples": [
            "Turn these notes into a polite email to my landlord",
            "Make this email shorter and friendlier",
            "Help me say no to this meeting without sounding rude",
        ],
        "modules": ["Writing emails", "Replies", "Changing the tone"],
        "editions": ["simple"],
    },
]


def manager_text(skill, edition):
    modules = "\n".join(f"- {m}" for m in skill["modules"])
    return (
        f"---\nname: {skill['id']}\ndescription: {skill['summary']}\n---\n\n"
        f"<!-- {MOCK_NOTE} -->\n\n"
        f"# {skill['name']} ({edition} edition)\n\n{skill['description']}\n\n## Modules\n{modules}\n"
    )


def module_text(skill, module, edition):
    return f"<!-- {MOCK_NOTE} -->\n\n# {module}\n\nPlaceholder module for the {skill['name']} skill ({edition} edition).\n"


def slug(text):
    return text.lower().replace(" ", "-")


def write_zip(path, entries):
    path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in entries.items():
            z.writestr(name, text)
    return path.stat().st_size


def build_edition(skill, edition):
    sid = skill["id"]
    base = ROOT / "skills" / sid / edition
    rel = f"skills/{sid}/{edition}"
    prefix = f"{sid}-{edition}"
    manager = manager_text(skill, edition)
    modules = {m: module_text(skill, m, edition) for m in skill["modules"]}

    # Claude layout: the skill folder inside the zip.
    claude_entries = {f"{sid}/SKILL.md": manager}
    claude_entries.update({f"{sid}/modules/{slug(m)}.md": t for m, t in modules.items()})
    claude_size = write_zip(base / f"{prefix}-claude.zip", claude_entries)

    # Gemini layout: SKILL.md at the zip's root.
    gemini_entries = {"SKILL.md": manager}
    gemini_entries.update({f"modules/{slug(m)}.md": t for m, t in modules.items()})
    gemini_size = write_zip(base / f"{prefix}-gemini.zip", gemini_entries)

    # ChatGPT personal accounts: one zip with instructions.txt + manager.md + modules.md,
    # plus the same short text loose, for the Copy button.
    instructions = (
        f"You are my {skill['name']} assistant. Always follow the file \"manager.md\" in this project, "
        f"and use \"modules.md\" for the details of each task. Reply in the language I write in. "
        f"({MOCK_NOTE})\n\nAbout me (edit this):\n-"
    )
    merged_modules = "\n\n".join(modules.values())
    (base / f"{prefix}-chatgpt-personal-instructions.txt").write_text(instructions, encoding="utf-8")
    personal_size = write_zip(
        base / f"{prefix}-chatgpt-personal.zip",
        {"instructions.txt": instructions, "manager.md": manager, "modules.md": merged_modules},
    )
    # ChatGPT work accounts: a real skill zip (same layout as Claude).
    work_size = write_zip(base / f"{prefix}-chatgpt-work.zip", claude_entries)

    # Universal copy-paste text.
    universal = (
        f"[{MOCK_NOTE}]\n\nFrom now on, act as my {skill['name']} assistant.\n\n{manager}\n\n{merged_modules}"
    )
    universal_path = base / f"{prefix}-universal.txt"
    universal_path.write_text(universal, encoding="utf-8")

    claude_zip = {"type": "zip", "path": f"{rel}/{prefix}-claude.zip", "sizeBytes": claude_size}
    gemini_zip = {"type": "zip", "path": f"{rel}/{prefix}-gemini.zip", "sizeBytes": gemini_size}
    work_zip = {"type": "zip", "path": f"{rel}/{prefix}-chatgpt-work.zip", "sizeBytes": work_size}
    # Every AI has variants = ways of using it (CONTRACT.md 2). Several can share a file.
    gemini_variants = {"app": gemini_zip, "chrome": gemini_zip, "cli": claude_zip}
    chatgpt_variants = {
        "personal": {
            "type": "chatgpt-project",
            "path": f"{rel}/{prefix}-chatgpt-personal.zip",
            "sizeBytes": personal_size,
            "instructions": f"{rel}/{prefix}-chatgpt-personal-instructions.txt",
        },
        "work": work_zip,
        "codex": work_zip,
    }
    if edition == "full":
        # On purpose, so the website's "Not available" state can be tested on ways of using an AI.
        del gemini_variants["cli"]
        del chatgpt_variants["codex"]

    return {
        "targets": {
            "claude": {"variants": {"app": claude_zip, "code": claude_zip}},
            "gemini": {"variants": gemini_variants},
            "chatgpt": {"variants": chatgpt_variants},
            "universal": {
                "type": "text",
                "path": f"{rel}/{prefix}-universal.txt",
                "sizeBytes": universal_path.stat().st_size,
            },
        }
    }


KIT_RULES = f"""{MOCK_NOTE}

ABOUT ME
- I teach [subject] to [age] students.

HOW I WANT YOU TO ANSWER
- Lesson plans with timing. Plain words.
"""


def build_kits():
    """One mock kit, so the "See starter kit" link and the kit page can be tested."""
    base = ROOT / "kits" / "education-kit"
    base.mkdir(parents=True)
    rules = base / "education-kit-kit-rules.txt"
    rules.write_text(KIT_RULES, encoding="utf-8")
    zip_path = base / "education-kit-kit.zip"
    with zipfile.ZipFile(zip_path, "w") as z:
        z.writestr("education-kit-kit/rules.txt", KIT_RULES)
        z.writestr("education-kit-kit/HOW-TO-USE.txt", MOCK_NOTE)
        z.writestr("education-kit-kit/personalize-prompt.txt", MOCK_NOTE)
    (base / "education-kit-kit-personalize-prompt.txt").write_text(MOCK_NOTE + "\n\nAsk me 5 short questions, then write my rules.", encoding="utf-8")
    return [
        {
            "id": "education-kit",
            "name": "Teacher Kit (mock)",
            "group": "education",
            "icon": "book",
            "summary": "MOCK: rules that set your AI up for teaching.",
            "description": "MOCK: a kit made for testing the website.",
            "madeFor": ["Teachers"],
            "changes": ["MOCK: lessons with timing", "MOCK: plain words"],
            "templates": ["Lesson plan"],
            "headline": "MOCK: every lesson ready in minutes.",
            "benefits": ["MOCK: lessons with timing", "MOCK: plain words", "MOCK: personalize in 2 minutes"],
            "before": "\"MOCK: Here is a lesson about fractions…\"",
            "after": "\"MOCK: 45-minute lesson for 10-year-olds: warm-up 5 min, …\"",
            "includes": ["MOCK: ready-to-paste rules", "MOCK: a 2-minute personalization prompt", "MOCK: a short how-to"],
            "updated": "2026-12-20",
            "skills": ["teacher"],
            "download": {"type": "zip", "path": "kits/education-kit/education-kit-kit.zip", "sizeBytes": zip_path.stat().st_size},
            "rules": {"type": "text", "path": "kits/education-kit/education-kit-kit-rules.txt", "chars": len(KIT_RULES)},
            "personalize": {"type": "text", "path": "kits/education-kit/education-kit-kit-personalize-prompt.txt", "chars": 80},
        }
    ]


LIGHT_FIELDS = ["id", "name", "domain", "icon", "summary", "madeFor", "tags", "parent", "kit"]


def write_light_files(catalog):
    """The light files of CONTRACT.md 11: catalog-index.json, meta.json and skills/<id>/page.json."""
    light = []
    for skill in catalog["skills"]:
        page = f"skills/{skill['id']}/page.json"
        (ROOT / page).parent.mkdir(parents=True, exist_ok=True)
        (ROOT / page).write_text(json.dumps(skill, indent=2, ensure_ascii=False), encoding="utf-8")
        entry = {k: skill[k] for k in LIGHT_FIELDS if k in skill}
        if skill.get("notice"):
            entry["notice"] = True
        entry["editions"] = list(skill["editions"])
        entry["page"] = page
        light.append(entry)
    index = {k: v for k, v in catalog.items() if k != "skills"}
    index["skills"] = light
    (ROOT / "catalog-index.json").write_text(json.dumps(index, indent=2, ensure_ascii=False), encoding="utf-8")
    meta = {
        "schemaVersion": catalog["schemaVersion"],
        "generatedAt": catalog["generatedAt"],
        "lastUpdated": catalog["lastUpdated"],
        "counts": {k: len(catalog[k]) for k in ("skills", "domains", "kits", "guides")},
    }
    (ROOT / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")


def main():
    if ROOT.exists():
        shutil.rmtree(ROOT)
    ROOT.mkdir(parents=True)
    skills_out = []
    for s in SKILLS:
        entry = {k: v for k, v in s.items() if k != "editions"}
        entry["version"] = "1.0.0"
        entry["updated"] = "2026-12-20"
        entry["editions"] = {e: build_edition(s, e) for e in s["editions"]}
        skills_out.append(entry)
    catalog = {
        "schemaVersion": 1,
        "generatedAt": "2026-12-20T12:00:00Z",
        "lastUpdated": "2026-12-20",
        "domains": DOMAINS,
        "skills": skills_out,
        "kits": build_kits(),
        "guides": [],
    }
    (ROOT / "catalog.json").write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    write_light_files(catalog)
    print(f"Mock dist written to {ROOT}")


if __name__ == "__main__":
    main()
