from pathlib import Path

import pillow_heif
from PIL import Image, ImageOps


PHOTO_DIRECTORY = Path(__file__).resolve().parents[1] / "dark-portfolio" / "gallery" / "photos"
SUPPORTED_EXTENSIONS = {".heic", ".heif", ".jpg", ".jpeg", ".png"}
MAX_DIMENSION = 1600


def optimize_photos() -> int:
    pillow_heif.register_heif_opener()

    if not PHOTO_DIRECTORY.is_dir():
        raise FileNotFoundError(f"Photo directory does not exist: {PHOTO_DIRECTORY}")

    raw_photos = sorted(
        (
            path
            for path in PHOTO_DIRECTORY.iterdir()
            if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
        ),
        key=lambda path: path.name.casefold(),
    )

    if not raw_photos:
        print(f"No raw photos to convert in {PHOTO_DIRECTORY}")
        return 0

    for source_path in raw_photos:
        output_path = source_path.with_suffix(".webp")

        with Image.open(source_path) as source:
            image = ImageOps.exif_transpose(source)
            if image.mode != "RGB":
                image = image.convert("RGB")

            image.thumbnail(
                (MAX_DIMENSION, MAX_DIMENSION),
                Image.Resampling.LANCZOS,
            )
            image.save(output_path, format="WEBP", quality=82, method=6)
            width, height = image.size

        source_path.unlink()
        print(f"Converted {source_path.name} -> {output_path.name} ({width}x{height})")

    return len(raw_photos)


if __name__ == "__main__":
    optimize_photos()
