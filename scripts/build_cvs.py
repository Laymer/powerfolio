"""Rebuild both public CV PDFs from scripts/cv/{en,fr}.json.

Run with Python, ReportLab (built with 5.0.1) and the system DejaVu Sans fonts.
"""

import json
import re
from html import escape
from io import BytesIO
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]
FONTS = Path("/usr/share/fonts/truetype/dejavu")
NAME = "Igor Kopestenski"
INK = colors.HexColor("#17202d")
ACCENT = colors.HexColor("#253856")

# (font size, leading, space after), in points
SPACING = {
    "name": (22, 27, 8),
    "name-small": (15, 19, 3),
    "role": (12, 15, 7),
    "contact": (9, 12, 2),
    "h1": (11.5, 15, 6),
    "h2": (10, 13, 3),
    "meta": (8.6, 11.2, 4),
    "body": (9.2, 12.6, 5),
    "bullet": (9.2, 12.6, 4),
    "small": (8.3, 11, 5),
    "link": (8.5, 11.5, 4),
}


def make_styles():
    pdfmetrics.registerFont(TTFont("DejaVu", str(FONTS / "DejaVuSans.ttf")))
    pdfmetrics.registerFont(TTFont("DejaVu-Bold", str(FONTS / "DejaVuSans-Bold.ttf")))
    styles = {}
    headings = {"name", "name-small", "role", "h1", "h2"}
    for kind, (size, leading, after) in SPACING.items():
        styles[kind] = ParagraphStyle(
            kind, fontName="DejaVu-Bold" if kind in headings else "DejaVu",
            fontSize=size, leading=leading, spaceAfter=after,
            spaceBefore=8 if kind == "h1" else 0,
            textColor=ACCENT if kind in {"h1", "role"} else INK,
            keepWithNext=kind in headings or kind == "meta",
            leftIndent=9 if kind == "bullet" else 0,
            firstLineIndent=-7 if kind == "bullet" else 0,
        )
    return styles


def draw_footer(canvas, doc):
    canvas.setFont("DejaVu", 8)
    canvas.setFillColor(colors.HexColor("#505b6d"))
    canvas.drawString(42, 25, NAME)
    canvas.drawRightString(A4[0] - 42, 25, str(doc.page))


def build(language, styles):
    blocks = json.loads((ROOT / "scripts" / "cv" / f"{language}.json").read_text(encoding="utf-8"))
    flow = []
    for kind, text in blocks:
        if kind == "pagebreak":
            flow.append(PageBreak())
            continue
        markup = re.sub(r"https://[^\s<]+", r'<link href="\g<0>" color="#253856">\g<0></link>', escape(text))
        flow.append(Paragraph(("• " if kind == "bullet" else "") + markup, styles[kind]))

    title = f"Igor-Kopestenski-CV-{language.upper()}"
    output = BytesIO()
    doc = SimpleDocTemplate(
        output, pagesize=A4, leftMargin=42, rightMargin=42,
        topMargin=34, bottomMargin=38, title=title, author=NAME,
        lang=language, invariant=1,
    )
    doc.build(flow, onFirstPage=draw_footer, onLaterPages=draw_footer)
    if doc.page != 2:
        raise ValueError(f"{title} rendered to {doc.page} pages (expected two).")
    return ROOT / "assets" / "cv" / f"{title}.pdf", output.getvalue()


if __name__ == "__main__":
    styles = make_styles()
    documents = [build(language, styles) for language in ("en", "fr")]
    for path, data in documents:
        path.write_bytes(data)
