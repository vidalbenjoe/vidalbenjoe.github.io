"""Compose horizontal screenshot collages from PORTFOLIO_BENJOE.pdf."""
from __future__ import annotations

import fitz
from pathlib import Path
from PIL import Image

PDF = Path(r"d:\PORTFOLIO_BENJOE.pdf")
OUT = Path(r"c:\Repositories\vidalbenjoe.github.io\public\projects")
OUT.mkdir(parents=True, exist_ok=True)

# page number (1-based) -> output slug
TARGETS = {
    3: "careerme",
    4: "healthme",
    5: "harana",
    7: "alet",
    8: "pacquiao-mayweather",
}

GAP = 24
PAD = 40
BG = (246, 243, 238)  # matches portfolio paper background


def extract_page_shots(doc: fitz.Document, page_index: int) -> list[Image.Image]:
    page = doc[page_index]
    shots: list[tuple[int, Image.Image]] = []
    for img in page.get_images(full=True):
        xref = img[0]
        data = doc.extract_image(xref)
        w, h = data["width"], data["height"]
        # phone screenshots are taller than wide
        if h <= w:
            continue
        path = OUT / f"_tmp_{page_index}_{xref}.{data['ext']}"
        path.write_bytes(data["image"])
        im = Image.open(path).convert("RGB")
        shots.append((w * h, im))
        path.unlink(missing_ok=True)
    shots.sort(key=lambda item: item[0], reverse=True)
    # keep up to 4 unique-looking frames
    return [im for _, im in shots[:4]]


def compose(slug: str, images: list[Image.Image]) -> Path:
    if not images:
        raise RuntimeError(f"No screenshots for {slug}")

    # normalize height
    target_h = 900
    resized: list[Image.Image] = []
    for im in images:
        ratio = target_h / im.height
        resized.append(im.resize((max(1, int(im.width * ratio)), target_h), Image.Resampling.LANCZOS))

    width = PAD * 2 + sum(im.width for im in resized) + GAP * (len(resized) - 1)
    height = PAD * 2 + target_h
    canvas = Image.new("RGB", (width, height), BG)

    x = PAD
    for im in resized:
        canvas.paste(im, (x, PAD))
        x += im.width + GAP

    out_path = OUT / f"{slug}.png"
    canvas.save(out_path, optimize=True)
    return out_path


def main() -> None:
    doc = fitz.open(PDF)
    for page_num, slug in TARGETS.items():
        shots = extract_page_shots(doc, page_num - 1)
        path = compose(slug, shots)
        print(f"{slug}: {len(shots)} shots -> {path.name} ({path.stat().st_size} bytes)")

    # cleanup old embeds / page dumps if present
    for pattern in ("*-embed.*",):
        for stale in OUT.glob(pattern):
            stale.unlink()
            print(f"removed {stale.name}")


if __name__ == "__main__":
    main()
