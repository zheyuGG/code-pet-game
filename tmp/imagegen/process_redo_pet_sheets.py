from pathlib import Path
import subprocess
import sys

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = ROOT / "tmp" / "imagegen" / "redo_pets"
WORK_DIR = RAW_DIR / "crops"
OUT_ROOT = ROOT / "public" / "assets" / "pets"
CHROMA_SCRIPT = Path.home() / ".codex" / "skills" / ".system" / "imagegen" / "scripts" / "remove_chroma_key.py"

PETS = [
    "a_058",
    "a_075",
    "a_073",
    "a_063",
    "a_067",
    "a_066",
    "a_071",
    "a_079",
    "a_080",
    "a_065",
    "a_053",
    "a_057",
]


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
            "40",
            "--opaque-threshold",
            "110",
            "--edge-feather",
            "1",
            "--despill",
            "--force",
        ],
        check=True,
    )


def resize_final(source: Path, out_path: Path) -> None:
    with Image.open(source) as img:
        rgba = img.convert("RGBA")
        resized = rgba.resize((1024, 1024), Image.Resampling.BICUBIC)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        resized.save(out_path)


def main() -> None:
    WORK_DIR.mkdir(parents=True, exist_ok=True)
    for pet_id in PETS:
        sheet_a = RAW_DIR / f"{pet_id}_sheetA_raw.png"
        sheet_b = RAW_DIR / f"{pet_id}_sheetB_raw.png"
        if not sheet_a.exists() or not sheet_b.exists():
            raise FileNotFoundError(f"Missing raw sheet for {pet_id}")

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


if __name__ == "__main__":
    main()
