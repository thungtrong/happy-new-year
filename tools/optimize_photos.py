"""
Nén ảnh trong assets/photos để web tải nhanh và xoá thông tin EXIF (GPS, model máy...).

- Xoay ảnh đúng chiều theo EXIF của điện thoại rồi mới xoá EXIF.
- Thu nhỏ cạnh dài về tối đa 1600px, lưu JPEG chất lượng 82, giữ nguyên tên file.
- Ảnh gốc được sao lưu sang thư mục ../happy-new-year-originals (nằm ngoài repo, không bị đẩy lên GitHub).
- Ảnh đã nhỏ và không có EXIF thì bỏ qua.

Cách chạy (cần Pillow: pip install pillow):
    python3 tools/optimize_photos.py
"""
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_SIDE = 1600
QUALITY = 82
MAX_BYTES = 600 * 1024
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "assets" / "photos"
ORIGINALS = ROOT.parent / f"{ROOT.name}-originals"


def needs_work(path, image):
    return (
        path.stat().st_size > MAX_BYTES
        or max(image.size) > MAX_SIDE
        or image.format != "JPEG"
        or bool(image.getexif())
    )


def optimize(path):
    with Image.open(path) as image:
        if not needs_work(path, image):
            return None
        before = path.stat().st_size
        ORIGINALS.mkdir(exist_ok=True)
        backup = ORIGINALS / path.name
        if not backup.exists():
            shutil.copy2(path, backup)

        result = ImageOps.exif_transpose(image).convert("RGB")
        result.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        result.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)
        return before, path.stat().st_size, result.size


def main():
    files = sorted(p for p in PHOTOS.iterdir() if p.is_file() and p.suffix.lower() in EXTENSIONS)
    for path in files:
        try:
            outcome = optimize(path)
        except OSError as error:
            print(f"  BỎ QUA {path.name}: {error}", file=sys.stderr)
            continue
        if outcome:
            before, after, size = outcome
            print(f"  {path.name}: {before / 1024 / 1024:.1f}MB -> {after / 1024:.0f}KB ({size[0]}x{size[1]})")
    print(f"Xong. Ảnh gốc được giữ tại: {ORIGINALS}")


if __name__ == "__main__":
    main()
