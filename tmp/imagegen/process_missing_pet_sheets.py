from pathlib import Path
import subprocess
import sys

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = ROOT / "tmp" / "imagegen" / "missing_pets"
WORK_DIR = RAW_DIR / "crops"
OUT_ROOT = ROOT / "public" / "assets" / "pets"
CHROMA_SCRIPT = Path.home() / ".codex" / "skills" / ".system" / "imagegen" / "scripts" / "remove_chroma_key.py"


def crop_half(source: Path, out_path: Path, side: str) -> None:
    with Image.open(source) as img:
        width, height = img.size
        mid = width // 2
        box = (0, 0, mid, height) if side == "left" else (mid, 0, width, height)
        img.crop(box).save(out_path)


def remove_green(source: Path, out_path: Path) -> None:
    subprocess.run(
        [
            sys.executable,
            str(CHROMA_SCRIPT),
            "--input",
            str(source),
            "--out",
            str(out_path),
            "--key-color",
            "#00ff00",
            "--soft-matte",
            "--transparent-threshold",
            "80",
            "--opaque-threshold",
            "170",
            "--edge-feather",
            "1",
            "--despill",
            "--force",
        ],
        check=True,
    )


def resize_final(source: Path, out_path: Path) -> None:
    with Image.open(source) as img:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        img.convert("RGBA").resize((1024, 1024), Image.Resampling.BICUBIC).save(out_path)


def process_pet(pet_id: str) -> None:
    sheet_a = RAW_DIR / f"{pet_id}_sheetA_raw.png"
    sheet_b = RAW_DIR / f"{pet_id}_sheetB_raw.png"
    if not sheet_a.exists() or not sheet_b.exists():
        raise FileNotFoundError(f"Missing raw sheet for {pet_id}")

    WORK_DIR.mkdir(parents=True, exist_ok=True)
    jobs = [
        (sheet_a, "left", 1),
        (sheet_a, "right", 2),
        (sheet_b, "left", 3),
        (sheet_b, "right", 4),
    ]
    for sheet, side, stage in jobs:
        crop_path = WORK_DIR / f"{pet_id}_stage-{stage}_crop.png"
        alpha_path = WORK_DIR / f"{pet_id}_stage-{stage}_alpha.png"
        final_path = OUT_ROOT / pet_id / f"stage-{stage}.png"
        crop_half(sheet, crop_path, side)
        remove_green(crop_path, alpha_path)
        resize_final(alpha_path, final_path)
        print(final_path)


def main() -> None:
    pet_ids = sys.argv[1:]
    if not pet_ids:
        raise SystemExit("Usage: process_missing_pet_sheets.py <pet_id> [<pet_id>...]")
    for pet_id in pet_ids:
        process_pet(pet_id)


if __name__ == "__main__":
    main()
