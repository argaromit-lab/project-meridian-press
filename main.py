"""Write the committed news image using the Python standard library only."""
from pathlib import Path
import os
import struct


def main():
    source = Path(__file__).resolve().with_name("entry.png")
    image = source.read_bytes()
    if not image.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError("The committed artifact is not a PNG")
    width, height = struct.unpack(">II", image[16:24])
    if not (0 < width <= 1024 and 0 < height <= 1024 and len(image) <= 1048576):
        raise ValueError("The committed image exceeds the bounty limits")
    output = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    output.mkdir(parents=True, exist_ok=True)
    destination = output / "entry.png"
    destination.write_bytes(image)
    destination.chmod(0o644)


if __name__ == "__main__":
    main()
