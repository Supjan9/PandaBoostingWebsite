from datetime import datetime, timezone
from pathlib import Path
import re
import subprocess

REPO_ROOT = Path(r"C:\Users\B96\WebstormProjects\PandaBoostingWebsite")
SOURCE_DIR = Path(r"C:\Users\B96\Documents\ShareX\FinishedJobs")
FULL_DIR = REPO_ROOT / "public" / "images" / "completed-jobs" / "full"
THUMB_DIR = REPO_ROOT / "public" / "images" / "completed-jobs" / "thumbs"
FFMPEG_BIN = r"C:\Program Files\ShareX\ffmpeg.exe"
FULL_SCALE_FILTER = "scale='min(1600,iw)':-2:flags=lanczos"
THUMB_SCALE_FILTER = "scale=480:-2:flags=lanczos"
FULL_WEBP_QUALITY = "82"
THUMB_WEBP_QUALITY = "72"
DATE_PREFIX_RE = re.compile(r"^(\d{4}-\d{2}-\d{2})")
SUPPORTED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}


def build_output_stem(src: Path) -> str:
    stem = src.stem
    if DATE_PREFIX_RE.match(stem):
        return stem
    stamp = src.stat().st_mtime
    prefix = datetime.fromtimestamp(stamp, tz=timezone.utc).strftime("%Y-%m-%d")
    return f"{prefix}_{stem}"


def convert_image(src: Path) -> None:
    stem = build_output_stem(src)
    full_out = FULL_DIR / f"{stem}.webp"
    thumb_out = THUMB_DIR / f"{stem}.webp"

    if full_out.exists() and thumb_out.exists():
        return

    subprocess.run(
        [
            FFMPEG_BIN,
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src),
            "-vf",
            FULL_SCALE_FILTER,
            "-c:v",
            "libwebp",
            "-quality",
            FULL_WEBP_QUALITY,
            str(full_out),
        ],
        check=True,
    )

    subprocess.run(
        [
            FFMPEG_BIN,
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src),
            "-vf",
            THUMB_SCALE_FILTER,
            "-c:v",
            "libwebp",
            "-quality",
            THUMB_WEBP_QUALITY,
            str(thumb_out),
        ],
        check=True,
    )


def main() -> None:
    SOURCE_DIR.mkdir(parents=True, exist_ok=True)
    FULL_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_DIR.mkdir(parents=True, exist_ok=True)

    for src in sorted(SOURCE_DIR.iterdir()):
        if not src.is_file():
            continue
        if src.suffix.lower() not in SUPPORTED_EXTENSIONS:
            continue
        convert_image(src)


if __name__ == "__main__":
    main()