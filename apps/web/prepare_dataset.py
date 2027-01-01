
import json
import random
import zipfile
from pathlib import Path
from PIL import Image

# Project paths
ROOT = Path(__file__).resolve().parent
RAW = ROOT / "data" / "raw"
OUTPUT = ROOT / "datasets" / "structural_damage"

IMAGE_ZIP = RAW / "imagedata.zip"
JSON_ZIP = RAW / "jsondata.zip"

# Five defect classes
CLASSES = {
    "Crack": 0,
    "Rebar corrosion": 1,
    "Concrete spalling": 2,
    "Rebar exposure": 3,
    "Concrete crushing": 4,
}

SPLITS = {
    "train": 0.70,
    "val": 0.20,
    "test": 0.10,
}

random.seed(42)


def get_zip_files(zip_file):
    return {
        Path(name).stem: name
        for name in zip_file.namelist()
        if not name.endswith("/")
    }


def polygon_to_yolo(points, width, height):
    values = []

    for x, y in points:
        values.append(f"{max(0, min(1, x / width)):.6f}")
        values.append(f"{max(0, min(1, y / height)):.6f}")

    return " ".join(values)


def main():
    if not IMAGE_ZIP.exists() or not JSON_ZIP.exists():
        raise FileNotFoundError(
            "imagedata.zip or jsondata.zip not found in data/raw"
        )

    for split in SPLITS:
        (OUTPUT / "images" / split).mkdir(
            parents=True, exist_ok=True
        )
        (OUTPUT / "labels" / split).mkdir(
            parents=True, exist_ok=True
        )

    counts = {name: 0 for name in CLASSES}
    image_counts = {name: 0 for name in CLASSES}
    processed = 0
    skipped = 0

    with zipfile.ZipFile(IMAGE_ZIP) as images_zip, \
         zipfile.ZipFile(JSON_ZIP) as json_zip:

        images = get_zip_files(images_zip)
        annotations = get_zip_files(json_zip)

        common = sorted(set(images) & set(annotations))
        random.shuffle(common)

        total = len(common)
        train_end = int(total * 0.70)
        val_end = int(total * 0.90)

        split_names = (
            ["train"] * train_end
            + ["val"] * (val_end - train_end)
            + ["test"] * (total - val_end)
        )

        random.shuffle(split_names)

        print(f"Matching image/JSON pairs: {total}")

        for index, stem in enumerate(common):
            split = split_names[index]

            try:
                annotation = json.loads(
                    json_zip.read(annotations[stem])
                )

                image_bytes = images_zip.read(images[stem])

                from io import BytesIO

                with Image.open(BytesIO(image_bytes)) as source:
                    image = source.convert("RGB")
                    width, height = image.size

                    image_path = (
                        OUTPUT / "images" / split / f"{stem}.jpg"
                    )
                    image.save(image_path, quality=95)

                yolo_lines = []
                present_classes = set()

                for shape in annotation.get("shapes", []):
                    label = shape.get("label")

                    if label not in CLASSES:
                        continue

                    points = shape.get("points", [])

                    if len(points) < 3:
                        continue

                    class_id = CLASSES[label]
                    polygon = polygon_to_yolo(
                        points, width, height
                    )

                    yolo_lines.append(
                        f"{class_id} {polygon}"
                    )

                    counts[label] += 1
                    present_classes.add(label)

                label_path = (
                    OUTPUT / "labels" / split / f"{stem}.txt"
                )

                label_path.write_text(
                    "\n".join(yolo_lines),
                    encoding="utf-8"
                )

                for label in present_classes:
                    image_counts[label] += 1

                processed += 1

                if processed % 100 == 0:
                    print(f"Processed: {processed}/{total}")

            except Exception as error:
                skipped += 1
                print(f"Skipped {stem}: {error}")

    yaml_path = OUTPUT / "data.yaml"

    yaml_content = (
        f"path: {OUTPUT.as_posix()}\n"
        "train: images/train\n"
        "val: images/val\n"
        "test: images/test\n"
        f"nc: {len(CLASSES)}\n"
        "names:\n"
    )

    for name, class_id in CLASSES.items():
        yaml_content += f"  {class_id}: '{name}'\n"

    yaml_path.write_text(yaml_content, encoding="utf-8")

    print("\n========== DATASET REPORT ==========")
    print(f"Processed images: {processed}")
    print(f"Skipped images: {skipped}")

    print("\nPolygon counts:")
    for name, count in counts.items():
        print(f"{name}: {count}")

    print("\nImages containing each class:")
    for name, count in image_counts.items():
        print(f"{name}: {count}")

    print(f"\nDataset saved at: {OUTPUT}")
    print(f"Configuration: {yaml_path}")


if __name__ == "__main__":
    main()

