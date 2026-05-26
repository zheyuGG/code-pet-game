from pathlib import Path
import subprocess
import sys

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
WORK_DIR = ROOT / "tmp" / "imagegen" / "redo_pets" / "crops"
OUT_ROOT = ROOT / "public" / "assets" / "pets"
CHROMA_SCRIPT = Path.home() / ".codex" / "skills" / ".system" / "imagegen" / "scripts" / "remove_chroma_key.py"

FILES = [
    ("a_073", 3),
    ("a_063", 3),
    ("a_067", 1),
    ("a_067", 3),
    ("a_067", 4),
    ("a_066", 1),
    ("a_066", 2),
    ("a_066", 3),
    ("a_066", 4),
    ("a_071", 1),
    ("a_071", 2),
    ("a_071", 3),
    ("a_071", 4),
    ("a_080", 3),
    ("a_080", 4),
    ("a_053", 3),
    ("a_053", 4),
    ("a_057", 1),
    ("a_057", 2),
    ("a_057", 3),
    ("a_057", 4),
]


def main() -> None:
    for pet_id, stage in FILES:
        crop_path = WORK_DIR / f"{pet_id}_stage-{stage}_crop.png"
        alpha_path = WORK_DIR / f"{pet_id}_stage-{stage}_alpha_fix.png"
        final_path = OUT_ROOT / pet_id / f"stage-{stage}.png"

        subprocess.run(
            [
                sys.executable,
                str(CHROMA_SCRIPT),
                "--input",
                str(crop_path),
                "--out",
                str(alpha_path),
                "--key-color",
                "#00ff00",
                "--soft-matte",
                "--transparent-threshold",
                "100",
                "--opaque-threshold",
                "180",
                "--edge-feather",
                "1",
                "--despill",
                "--force",
            ],
            check=True,
        )

        with Image.open(alpha_path) as img:
            img.convert("RGBA").resize((1024, 1024), Image.Resampling.BICUBIC).save(final_path)
        print(final_path)


if __name__ == "__main__":
    main()
