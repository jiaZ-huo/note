#!/usr/bin/env python3
"""Build a single-file copy of the local research hub."""

from pathlib import Path


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "index.html"
STYLES = ROOT / "styles.css"
SCRIPT = ROOT / "app.js"
OUTPUT = ROOT / "research-hub-standalone.html"


def main() -> None:
    html = SOURCE.read_text(encoding="utf-8")
    css = STYLES.read_text(encoding="utf-8")
    javascript = SCRIPT.read_text(encoding="utf-8")

    html = html.replace(
        '  <link rel="stylesheet" href="styles.css">',
        f"  <style>\n{css}\n  </style>",
    )
    html = html.replace(
        '  <script src="app.js"></script>',
        f"  <script>\n{javascript}\n  </script>",
    )
    OUTPUT.write_text(html, encoding="utf-8", newline="\n")
    print(f"Built: {OUTPUT}")
    print(f"Bytes: {OUTPUT.stat().st_size}")


if __name__ == "__main__":
    main()
