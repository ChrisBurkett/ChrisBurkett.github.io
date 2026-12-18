#!/usr/bin/env python3
"""Runs in the GitHub build only. Gives every post without a date the date of the
commit that FIRST added it, so posts sort by when you submitted them and editing a
post later never moves it. Posts with `date:` in front matter, or a date at the start
of the filename (2026-12-18-my-post.md), are left alone. Nothing is committed."""
import pathlib, re, subprocess, sys

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "content/posts")
for f in sorted(root.rglob("*.md")):
    if f.name == "_index.md" or re.match(r"\d{4}-\d{2}-\d{2}", f.name):
        continue
    text = f.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
    lines = text.split("\n")
    if lines[0].strip() == "+++":
        continue  # TOML front matter: not handled, leave as is
    has_fm = lines[0].strip() == "---" and "---" in [l.strip() for l in lines[1:]]
    end = [l.strip() for l in lines].index("---", 1) if has_fm else -1
    fm = lines[1:end] if has_fm else []
    if any(re.match(r"date\s*:", l) for l in fm):
        continue
    out = subprocess.run(["git", "log", "--follow", "--format=%aI", "--", str(f)],
                         capture_output=True, text=True).stdout.split()
    if not out:
        continue
    first = out[-1]
    if has_fm:
        lines.insert(1, f"date: {first}")
    else:
        lines = ["---", f"date: {first}", "---", ""] + lines
    f.write_text("\n".join(lines), encoding="utf-8")
    print(f"stamped {f} -> {first}")
