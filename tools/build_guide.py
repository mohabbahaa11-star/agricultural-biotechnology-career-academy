#!/usr/bin/env python3
"""Compile the practical guide source into Markdown, DOCX and PDF deliverables."""

from __future__ import annotations

import re
import subprocess
import tempfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "resources" / "Complete_Practical_Guide.md"
COURSE = ROOT / "learning" / "export_station_practical_course.md"
INTERVIEWS = ROOT / "interview" / "mock_interviews.md"
DOCX = ROOT / "resources" / "Complete_Practical_Guide.docx"
PDF = ROOT / "resources" / "Complete_Practical_Guide.pdf"
GENERATED_MARKER = "<!-- generated-course-content -->"


def rtl_paragraph(paragraph) -> None:
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    paragraph._p.get_or_add_pPr().append(OxmlElement("w:bidi"))


def rtl_run(run) -> None:
    run.font.name = "DejaVu Sans"
    run._element.rPr.rFonts.set(qn("w:ascii"), "DejaVu Sans")
    run._element.rPr.rFonts.set(qn("w:hAnsi"), "DejaVu Sans")
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "DejaVu Sans")
    run._element.get_or_add_rPr().append(OxmlElement("w:rtl"))


def add_bookmark(paragraph, name: str, bookmark_id: int) -> None:
    start = OxmlElement("w:bookmarkStart")
    start.set(qn("w:id"), str(bookmark_id))
    start.set(qn("w:name"), name)
    end = OxmlElement("w:bookmarkEnd")
    end.set(qn("w:id"), str(bookmark_id))
    paragraph._p.insert(0, start)
    paragraph._p.append(end)


def add_internal_link(paragraph, text: str, anchor: str) -> None:
    link = OxmlElement("w:hyperlink")
    link.set(qn("w:anchor"), anchor)
    run = OxmlElement("w:r")
    properties = OxmlElement("w:rPr")
    color = OxmlElement("w:color")
    color.set(qn("w:val"), "176B52")
    properties.append(color)
    run.append(properties)
    text_node = OxmlElement("w:t")
    text_node.text = text
    run.append(text_node)
    link.append(run)
    paragraph._p.append(link)
    rtl_paragraph(paragraph)


def add_external_link(paragraph, text: str, url: str) -> None:
    relation = paragraph.part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), relation)
    run = OxmlElement("w:r")
    text_node = OxmlElement("w:t")
    text_node.text = text
    run.append(text_node)
    link.append(run)
    paragraph._p.append(link)


def add_inline(paragraph, source: str) -> None:
    token = re.compile(r"(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\(https?://[^)]+\)|https?://\S+)")
    cursor = 0
    for match in token.finditer(source):
        if match.start() > cursor:
            run = paragraph.add_run(source[cursor : match.start()])
            rtl_run(run)
        value = match.group(0)
        if value.startswith("**"):
            run = paragraph.add_run(value[2:-2])
            run.bold = True
            rtl_run(run)
        elif value.startswith("`"):
            run = paragraph.add_run(value[1:-1])
            run.font.name = "DejaVu Sans Mono"
            run.font.size = Pt(9)
            rtl_run(run)
        else:
            if value.startswith("["):
                label, url = re.match(r"\[([^\]]+)\]\((https?://[^)]+)\)", value).groups()
            else:
                label = url = value.rstrip(".,؛")
            add_external_link(paragraph, label, url)
        cursor = match.end()
    if cursor < len(source):
        run = paragraph.add_run(source[cursor:])
        rtl_run(run)


def markdown_table(lines: list[str]) -> list[list[str]]:
    rows = []
    for line in lines:
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if cells and all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells):
            continue
        rows.append(cells)
    return rows


def compile_markdown() -> str:
    source = GUIDE.read_text(encoding="utf-8")
    if GENERATED_MARKER in source:
        source = source.split(GENERATED_MARKER, 1)[0].rstrip()
    else:
        old_interview = "## 13. أسئلة المقابلات وإجابات مصرية"
        if old_interview in source:
            source = source.split(old_interview, 1)[0].rstrip()

    source = re.sub(
        r"## فهرس الأقسام\n.*?(?=\n## 1\.)",
        "## فهرس الأقسام\n\nراجعِي الفهرس التفاعلي في نسختي Word وPDF.\n",
        source,
        flags=re.S,
    )
    course = COURSE.read_text(encoding="utf-8")
    course = re.sub(r"^# .*\n+", "", course, count=1)
    interviews = INTERVIEWS.read_text(encoding="utf-8")
    compiled = (
        source
        + "\n\n"
        + GENERATED_MARKER
        + "\n\n## 13. منهج التدريب العملي لمحطة التصدير\n\n"
        + course
        + "\n\n## 14. مقابلات موقفية حسب الوظيفة\n\n"
        + interviews
    ).rstrip() + "\n"
    GUIDE.write_text(compiled, encoding="utf-8")
    return compiled


def make_docx(markdown: str, images: dict[str, Path]) -> None:
    document = Document()
    section = document.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)

    normal = document.styles["Normal"]
    normal.font.name = "DejaVu Sans"
    normal.font.size = Pt(10)
    for style_name, size in (("Title", 24), ("Heading 1", 19), ("Heading 2", 15), ("Heading 3", 12)):
        style = document.styles[style_name]
        style.font.name = "DejaVu Sans"
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor(23, 86, 66)

    lines = markdown.splitlines()
    headings = [(i, len(match.group(1)), match.group(2).strip())
                for i, line in enumerate(lines)
                if (match := re.match(r"^(#{1,3})\s+(.+)$", line))]
    main_headings = [entry for entry in headings if entry[1] == 2 and "فهرس" not in entry[2]]
    bookmark_names = {line_number: f"chapter_{n}" for n, (line_number, _, _) in enumerate(main_headings, 1)}

    table_of_contents_added = False
    index = 0
    bookmark_id = 1
    while index < len(lines):
        line = lines[index]
        if not line.strip() or line.strip() == GENERATED_MARKER:
            index += 1
            continue

        heading = re.match(r"^(#{1,3})\s+(.+)$", line)
        if heading:
            level = len(heading.group(1))
            text = heading.group(2).strip()
            paragraph = document.add_paragraph(style="Title" if level == 1 else f"Heading {min(level - 1, 3)}")
            rtl_paragraph(paragraph)
            run = paragraph.add_run(text)
            rtl_run(run)
            if index in bookmark_names:
                add_bookmark(paragraph, bookmark_names[index], bookmark_id)
                bookmark_id += 1
            if level == 1 and not table_of_contents_added:
                toc_title = document.add_paragraph()
                rtl_paragraph(toc_title)
                toc_run = toc_title.add_run("فهرس المحتويات — اضغطي على عنوان للانتقال")
                toc_run.bold = True
                rtl_run(toc_run)
                for heading_line, _, heading_text in main_headings:
                    toc_paragraph = document.add_paragraph()
                    add_internal_link(toc_paragraph, heading_text, bookmark_names[heading_line])
                document.add_page_break()
                table_of_contents_added = True
            index += 1
            continue

        image_match = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)\s*$", line)
        if image_match:
            alt, image_path = image_match.groups()
            image = images.get(image_path)
            if image and image.exists():
                paragraph = document.add_paragraph()
                paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
                paragraph.add_run().add_picture(str(image), width=Inches(6.4))
                caption = document.add_paragraph()
                caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
                run = caption.add_run(alt)
                run.italic = True
                run.font.size = Pt(9)
                rtl_run(run)
            else:
                paragraph = document.add_paragraph()
                rtl_paragraph(paragraph)
                paragraph.add_run(f"[رسم غير متاح في هذا البناء: {alt}]")
            index += 1
            continue

        if line.startswith("|"):
            table_lines = []
            while index < len(lines) and lines[index].startswith("|"):
                table_lines.append(lines[index])
                index += 1
            rows = markdown_table(table_lines)
            if rows:
                column_count = max(map(len, rows))
                table = document.add_table(rows=0, cols=column_count)
                table.style = "Light Shading Accent 1"
                table.alignment = WD_TABLE_ALIGNMENT.RIGHT
                table._tbl.tblPr.append(OxmlElement("w:bidiVisual"))
                for row_index, cells in enumerate(rows):
                    cells.extend([""] * (column_count - len(cells)))
                    row_cells = table.add_row().cells
                    for col_index, text in enumerate(cells):
                        paragraph = row_cells[col_index].paragraphs[0]
                        rtl_paragraph(paragraph)
                        run = paragraph.add_run(text)
                        rtl_run(run)
                        if row_index == 0:
                            run.bold = True
            continue

        if line.lstrip().startswith(">"):
            paragraph = document.add_paragraph()
            paragraph.paragraph_format.left_indent = Inches(0.2)
            paragraph.paragraph_format.right_indent = Inches(0.2)
            rtl_paragraph(paragraph)
            add_inline(paragraph, line.lstrip()[1:].strip())
            index += 1
            continue

        if line.strip() == "---":
            paragraph = document.add_paragraph()
            paragraph.paragraph_format.space_after = Pt(5)
            paragraph.add_run("─" * 36)
            index += 1
            continue

        list_match = re.match(r"^\s*([-*]|\d+\.)\s+(.+)$", line)
        if list_match:
            paragraph = document.add_paragraph(style="List Bullet" if list_match.group(1) in {"-", "*"} else "List Number")
            rtl_paragraph(paragraph)
            add_inline(paragraph, list_match.group(2))
            index += 1
            continue

        paragraph = document.add_paragraph()
        rtl_paragraph(paragraph)
        add_inline(paragraph, line)
        index += 1

    footer = section.footer.paragraphs[0]
    rtl_paragraph(footer)
    footer.add_run("Agricultural Biotechnology Career Academy · دليل تدريبي وليس SOP").font.size = Pt(8)
    document.save(DOCX)


def main() -> None:
    markdown = compile_markdown()
    with tempfile.TemporaryDirectory(prefix="academy-lo-") as profile_dir:
        temp = Path(profile_dir)
        figure_relative = "../assets/images/equipment-principles.svg"
        figure_source = (GUIDE.parent / figure_relative).resolve()
        figure_profile = (temp / "figure-profile").as_uri()
        subprocess.run(
            [
                "libreoffice",
                "--headless",
                f"-env:UserInstallation={figure_profile}",
                "--convert-to",
                "png",
                "--outdir",
                str(temp),
                str(figure_source),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        make_docx(markdown, {figure_relative: temp / "equipment-principles.png"})
        profile = (temp / "pdf-profile").as_uri()
        subprocess.run(
            [
                "libreoffice",
                "--headless",
                f"-env:UserInstallation={profile}",
                "--convert-to",
                "pdf",
                "--outdir",
                str(PDF.parent),
                str(DOCX),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
    print(f"Generated {GUIDE.relative_to(ROOT)}, {DOCX.relative_to(ROOT)}, {PDF.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
