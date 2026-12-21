"""Create the approved brand assets and their comparison sheet."""

import base64
from io import BytesIO
from pathlib import Path
import struct
from xml.sax.saxutils import escape

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw
import pymupdf


ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
FONT = TTFont(ROOT / "League_Gothic" / "LeagueGothic-Regular-VariableFont_wdth.ttf")
CMAP = FONT.getBestCmap()
GLYPHS = FONT.getGlyphSet()
ADVANCES = FONT["hmtx"].metrics


def wordmark(label: str, x: float, baseline: float, cap_height: float, color: str) -> str:
    scale = cap_height / FONT["OS/2"].sCapHeight
    shapes = []
    cursor = 0
    for char in label:
        glyph_name = CMAP[ord(char)]
        pen = SVGPathPen(GLYPHS)
        GLYPHS[glyph_name].draw(pen)
        shapes.append(f'<path d="{pen.getCommands()}" transform="translate({cursor} 0)"/>')
        cursor += ADVANCES[glyph_name][0]
    return (
        f'<g transform="translate({x} {baseline}) scale({scale:.6f} {-scale:.6f})" '
        f'fill="{color}">{"".join(shapes)}</g>'
    )


def mark(x: float, y: float, size: float, rail: str, solid: str, outline: str) -> str:
    scale = size / 128
    return f'''
      <g transform="translate({x} {y}) scale({scale:.6f})" stroke-linejoin="miter" stroke-linecap="square">
        <path d="M24 17H43M24 17V105" fill="none" stroke="{rail}" stroke-width="5.8"/>
        <path d="M108 30V111H87" fill="none" stroke="{rail}" stroke-width="5.8"/>
        <path d="M39 39H91L39 91Z" fill="{solid}"/>
        <path d="M94 48V96H47Z" fill="none" stroke="{outline}" stroke-width="5.2"/>
      </g>'''


def text(x: int, y: int, content: str, size: int = 18, color: str = "#101010", weight: int = 500) -> str:
    return (
        f'<text x="{x}" y="{y}" fill="{color}" '
        f'font-family="Arial, Helvetica, sans-serif" font-size="{size}" '
        f'font-weight="{weight}">{escape(content)}</text>'
    )


def gradient_rect(x: int, y: int, width: int, height: int, radius: int, name: str) -> str:
    colors = ("#ff9510", "#ffab21", "#ffc433", "#ffdd46", "#fff558")
    bitmap = Image.new("RGBA", (width, height))
    painter = ImageDraw.Draw(bitmap)
    for i in range(width):
        progress = i / (width - 1) * (len(colors) - 1)
        stop = min(int(progress), len(colors) - 2)
        blend = progress - stop
        first = tuple(int(colors[stop][j : j + 2], 16) for j in (1, 3, 5))
        second = tuple(int(colors[stop + 1][j : j + 2], 16) for j in (1, 3, 5))
        color = tuple(round(a + (b - a) * blend) for a, b in zip(first, second))
        painter.line((i, 0, i, height), fill=(*color, 255))
    mask = Image.new("L", (width, height))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), radius=radius, fill=255)
    bitmap.putalpha(mask)
    buffer = BytesIO()
    bitmap.save(buffer, format="PNG")
    data = base64.b64encode(buffer.getvalue()).decode("ascii")
    return f'<image x="{x}" y="{y}" width="{width}" height="{height}" href="data:image/png;base64,{data}"/>'


concepts = [
    {
        "key": "A",
        "name": "SOLID SUN",
        "note": "Black geometry on portfolio yellow",
        "tile": "#ffc433",
        "rail": "#101010",
        "solid": "#101010",
        "outline": "#101010",
        "bar": "#ffc433",
        "word": "#101010",
        "nav": "#101010",
    },
    {
        "key": "B",
        "name": "NIGHT SIGNAL",
        "note": "Bright mark on the compact navbar black",
        "tile": "#101010",
        "rail": "#ffffff",
        "solid": "#ffc433",
        "outline": "#ffffff",
        "bar": "#101010",
        "word": "#ffffff",
        "nav": "#ffffff",
    },
    {
        "key": "C",
        "name": "MESH EDITION",
        "note": "Black mark over the hero gradient",
        "tile": "url(#brand-gradient)",
        "rail": "#101010",
        "solid": "#101010",
        "outline": "#101010",
        "bar": "url(#brand-gradient)",
        "word": "#101010",
        "nav": "#101010",
    },
]


def card(concept: dict[str, str], y: int) -> str:
    tile = concept["tile"]
    rail, solid, outline = (concept[k] for k in ("rail", "solid", "outline"))
    word = concept["word"]
    nav = concept["nav"]
    is_gradient = concept["key"] == "C"
    large_tile = gradient_rect(78, y + 89, 168, 168, 23, "large-gradient") if is_gradient else f'<rect x="78" y="{y + 89}" width="168" height="168" rx="23" fill="{tile}"/>'
    small_tile = gradient_rect(273, y + 184, 40, 40, 6, "small-gradient") if is_gradient else f'<rect x="273" y="{y + 184}" width="40" height="40" rx="6" fill="{tile}"/>'
    bar = gradient_rect(348, y + 106, 1008, 115, 24, "bar-gradient") if is_gradient else f'<rect x="348" y="{y + 106}" width="1008" height="115" rx="24" fill="{concept["bar"]}"/>'
    return f'''
      <g>
        <rect x="46" y="{y}" width="1348" height="282" rx="22" fill="#ffffff" stroke="#dedbd3"/>
        {text(78, y + 39, f'{concept["key"]} / {concept["name"]}', 18, '#101010', 700)}
        {text(78, y + 67, concept['note'], 14, '#6d6a64')}
        {large_tile}
        {mark(90, y + 101, 144, rail, solid, outline)}
        {small_tile}
        {mark(274, y + 185, 38, rail, solid, outline)}
        {text(266, y + 246, '32 PX', 11, '#6d6a64', 700)}
        {bar}
        {mark(378, y + 118, 90, rail, solid, outline)}
        {wordmark('SHREYAN.', 482, y + 193, 67, word)}
        {text(1043, y + 173, 'Work', 18, nav, 600)}
        {text(1124, y + 173, 'About', 18, nav, 600)}
        {text(1214, y + 173, 'Connect', 18, nav, 600)}
        {text(349, y + 250, 'NAVBAR LOGO LOCKUP', 11, '#6d6a64', 700)}
      </g>'''


body = "".join(card(concept, 100 + index * 300) for index, concept in enumerate(concepts))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 1035" width="1440" height="1035">
  <rect width="1440" height="1035" fill="#f5f3ed"/>
  {text(47, 51, 'SHREYAN / BRAND DIRECTIONS', 23, '#101010', 700)}
  {text(47, 76, 'Sketch-preserving symbol, League Gothic wordmark, and favicon scale check', 14, '#6d6a64')}
  {body}
  {text(47, 1020, 'Concept previews only. No website branding has been replaced.', 13, '#6d6a64')}
</svg>'''

OUT.joinpath("brand-directions.svg").write_text(svg, encoding="utf-8")


def asset(contents: str, view_box: str) -> str:
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}">{contents}</svg>'


brand_dir = ROOT / "public" / "brand"
brand_dir.mkdir(parents=True, exist_ok=True)
brand_dir.joinpath("logo-primary.svg").write_text(
    asset(
        mark(0, 3, 90, "#101010", "#101010", "#101010")
        + wordmark("SHREYAN.", 100, 78, 67, "#101010"),
        "0 0 360 96",
    ),
    encoding="utf-8",
)
brand_dir.joinpath("logo-inverse.svg").write_text(
    asset(
        mark(0, 3, 90, "#ffffff", "#ffc433", "#ffffff")
        + wordmark("SHREYAN.", 100, 78, 67, "#ffffff"),
        "0 0 360 96",
    ),
    encoding="utf-8",
)
brand_dir.joinpath("mark-primary.svg").write_text(
    asset(mark(0, 0, 128, "#101010", "#101010", "#101010"), "0 0 128 128"),
    encoding="utf-8",
)
brand_dir.joinpath("mark-inverse.svg").write_text(
    asset(mark(0, 0, 128, "#ffffff", "#ffc433", "#ffffff"), "0 0 128 128"),
    encoding="utf-8",
)
icon_svg = asset(
    '<rect width="128" height="128" rx="20" fill="#ffc433"/>'
    + mark(0, 0, 128, "#101010", "#101010", "#101010"),
    "0 0 128 128",
)
(ROOT / "src" / "app" / "icon.svg").write_text(
    icon_svg,
    encoding="utf-8",
)
icon_doc = pymupdf.open(stream=icon_svg.encode("utf-8"), filetype="svg")
icon_bitmap = Image.open(BytesIO(icon_doc[0].get_pixmap(matrix=pymupdf.Matrix(4, 4), alpha=True).tobytes("png"))).convert("RGBA")
small_icon = Image.new("RGBA", (16, 16), (255, 196, 51, 255))
small_draw = ImageDraw.Draw(small_icon)
small_draw.line(((2, 12), (2, 2), (5, 2)), fill="#101010", width=1)
small_draw.line(((13, 4), (13, 13), (10, 13)), fill="#101010", width=1)
small_draw.polygon(((4, 4), (10, 4), (4, 10)), fill="#101010")
small_draw.line(((11, 5), (11, 11), (5, 11), (11, 5)), fill="#101010", width=1)
small_mask = Image.new("L", (16, 16))
ImageDraw.Draw(small_mask).rounded_rectangle((0, 0, 15, 15), radius=2, fill=255)
small_icon.putalpha(small_mask)
sizes = (16, 32, 48, 64, 128, 256)
png_entries = []
for size in sizes:
    resized = small_icon if size == 16 else icon_bitmap.resize((size, size), Image.Resampling.LANCZOS)
    encoded = BytesIO()
    resized.save(encoded, format="PNG")
    png_entries.append(encoded.getvalue())
directory = bytearray(struct.pack("<HHH", 0, 1, len(sizes)))
offset = 6 + 16 * len(sizes)
for size, payload in zip(sizes, png_entries):
    directory.extend(struct.pack("<BBBBHHII", size % 256, size % 256, 0, 0, 1, 32, len(payload), offset))
    offset += len(payload)
(ROOT / "src" / "app" / "favicon.ico").write_bytes(directory + b"".join(png_entries))
apple_icon = Image.new("RGBA", (180, 180), (255, 196, 51, 255))
apple_icon.alpha_composite(icon_bitmap.resize((180, 180), Image.Resampling.LANCZOS))
apple_icon.convert("RGB").save(ROOT / "src" / "app" / "apple-icon.png")
print(brand_dir)
