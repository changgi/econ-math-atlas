#!/usr/bin/env python3
"""OG 공유 카드(1200×630) 생성 — 3D 아틀라스용."""
from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
VOID = (11, 16, 21)
PANEL = (17, 26, 34)
INK = (237, 242, 247)
SOFT = (169, 186, 200)
TEAL = (62, 217, 198)
AMBER = (240, 169, 75)
RULE = (36, 51, 63)

FONTS = [
    Path("/workspace/.fonts/NotoSansKR-700.ttf"),
    ROOT / ".fonts/NotoSansKR-700.ttf",
    Path("/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"),
]


def font(size: int) -> ImageFont.FreeTypeFont:
    for p in FONTS:
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(ROOT / "og.png"))
    args = ap.parse_args(argv)

    img = Image.new("RGB", (W, H), VOID)
    d = ImageDraw.Draw(img)

    for x in range(0, W, 40):
        d.line([(x, 0), (x, H)], fill=(16, 23, 30))
    for y in range(0, H, 40):
        d.line([(0, y), (W, y)], fill=(16, 23, 30))

    d.rectangle([0, 0, 12, H], fill=TEAL)
    d.text((66, 62), "3D · ECONOMICS & MATHEMATICS", font=font(22), fill=TEAL)
    d.text((66, 100), "만질 수 있는 곡면", font=font(62), fill=INK)
    d.text((66, 182), "효용·예산·생산·수요를 3차원에서 돌려 보는 실험실 다섯 개", font=font(25), fill=SOFT)

    # 미니 곡면: 안장 z = x² − y² — matplotlib 로 실제 셰이딩을 입힌다
    import numpy as np
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.colors import LinearSegmentedColormap

    xs = np.linspace(-2.2, 2.2, 60)
    ys = np.linspace(-2.2, 2.2, 60)
    X, Y = np.meshgrid(xs, ys)
    Z = X ** 2 - Y ** 2

    cmap = LinearSegmentedColormap.from_list(
        "atlas", ["#12303B", "#1E6F66", "#3ED9C6", "#F0A94B", "#FCE3BC"])
    fig = plt.figure(figsize=(5.2, 3.1), dpi=200)
    ax = fig.add_subplot(111, projection="3d")
    ax.set_facecolor("none")
    fig.patch.set_alpha(0)
    ax.plot_surface(X, Y, Z, cmap=cmap, rstride=2, cstride=2, linewidth=0,
                    antialiased=True, shade=True, alpha=0.98)
    ax.set_axis_off()
    ax.view_init(elev=26, azim=-58)
    ax.set_box_aspect((1, 1, 0.55))
    fig.subplots_adjust(left=0, right=1, bottom=0, top=1)
    from io import BytesIO

    buf = BytesIO()
    fig.savefig(buf, format="png", transparent=True)
    plt.close(fig)
    buf.seek(0)
    surf = Image.open(buf).convert("RGBA")
    surf = surf.resize((620, 370), Image.LANCZOS)
    img.paste(surf, (600, 250), surf)

    d.line([(66, 520), (W - 66, 520)], fill=RULE, width=2)
    d.text((66, 540), "GitHub · econ-math-atlas", font=font(20), fill=SOFT)
    d.text((W - 360, 540), "송창기 · 기록관리 × AI", font=font(20), fill=SOFT)

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)
    print(f"[og] {out} ({out.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
