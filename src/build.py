"""Build the standalone game, embedding the illustrated assets for offline play."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
ART = ROOT / "assets" / "art"
SOURCES = ("char.js", "room.js", "data.js", "endings.js", "logic.js", "bank.js", "pixel.js", "mini.js", "townart.js", "partyart.js", "icons.js", "town.js", "fest.js", "ui_head.js", "ui_tail.js")


def build():
    art = {
        image.relative_to(ART).with_suffix("").as_posix():
            "data:image/webp;base64," + base64.b64encode(image.read_bytes()).decode("ascii")
        for image in sorted(ART.rglob("*.webp"))
    }
    if not art:
        raise FileNotFoundError(f"No game illustrations found in {ART}")

    scripts = ["var ART = " + json.dumps(art, separators=(",", ":")) + ";"]
    scripts.extend((SRC / name).read_text(encoding="utf-8") for name in SOURCES)
    template = (SRC / "template.html").read_text(encoding="utf-8")
    (ROOT / "index.html").write_text(
        template.replace("/*SCRIPT*/", "\n".join(scripts), 1), encoding="utf-8"
    )


if __name__ == "__main__":
    build()
