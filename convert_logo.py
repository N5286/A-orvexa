from pathlib import Path

source = Path("public/logo.png")
target = Path("public/logo.webp")

print(f"source={source}")
print(f"target={target}")

if not source.exists():
    raise FileNotFoundError(f"Source file not found: {source}")

try:
    from PIL import Image
except ImportError as exc:
    raise ImportError("Pillow is not installed. Install it with 'pip install pillow'.") from exc

with Image.open(source) as im:
    im.save(target, "WEBP")

print(f"converted {source} -> {target}")
