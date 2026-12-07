from pathlib import Path
from PIL import Image, ImageDraw
import json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out" / "generated"
OUT.mkdir(parents=True, exist_ok=True)

# Create a small, deterministic palette/reference sheet for the animation pipeline.
image = Image.new("RGB", (720, 1280), "#9fc6c5")
draw = ImageDraw.Draw(image)
draw.ellipse((500, 130, 630, 260), fill="#f5dfa9")
draw.polygon([(0, 650), (160, 430), (340, 620), (520, 410), (720, 600), (720, 1280), (0, 1280)], fill="#7c9c78")
draw.polygon([(0, 880), (200, 760), (390, 870), (570, 740), (720, 850), (720, 1280), (0, 1280)], fill="#567d5e")
image.save(OUT / "environment-reference.png", optimize=True)
metadata = {
    "pipeline": "python-pillow",
    "canvas": {"width": 720, "height": 1280},
    "assets": ["environment-reference.png"],
    "purpose": "reference asset generated before video render"
}
(OUT / "manifest.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")
print("Prepared", len(metadata["assets"]), "asset(s) in", OUT)
