"""Generate PPT with app screenshot mockups embedded."""

import subprocess
import sys
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "docs" / "screenshots"
LOGO = ROOT / "assets" / "images" / "logo.png"
OUTPUT = ROOT / "Profil-Mahasiswa-UYM-Gambar.pptx"

PRIMARY = RGBColor(0x25, 0x63, 0xEB)
PRIMARY_DARK = RGBColor(0x1E, 0x40, 0xAF)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
TEXT = RGBColor(0x1E, 0x29, 0x3B)
LIGHT_BG = RGBColor(0xEF, 0xF6, 0xFF)
ACCENT = RGBColor(0xDB, 0xEA, 0xFE)


def ensure_screenshots():
    if not (SHOTS / "04-home.png").exists():
        subprocess.run([sys.executable, str(ROOT / "scripts" / "generate-app-screenshots.py")], check=True)


def set_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def title_bar(slide, title, subtitle=""):
    bar = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(1.2))
    bar.fill.solid()
    bar.fill.fore_color.rgb = PRIMARY
    bar.line.fill.background()
    box = slide.shapes.add_textbox(Inches(0.5), Inches(0.2), Inches(9), Inches(0.9))
    tf = box.text_frame
    tf.clear()
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = WHITE
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(13)
        p2.font.color.rgb = ACCENT


def add_phone(slide, image_path: Path, left: float, top: float = 1.45, height: float = 5.5):
    if not image_path.exists():
        return
    slide.shapes.add_picture(str(image_path), Inches(left), Inches(top), height=Inches(height))


def slide_cover(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, PRIMARY)
    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), Inches(4.15), Inches(1.1), Inches(1.7), Inches(1.7))
    lines = [
        ("Profil Mahasiswa UYM", 38, True, WHITE),
        ("Presentasi dengan Tampilan Aplikasi", 18, False, ACCENT),
        ("Muhamad Fajar Ilhami · NIM 23050802", 16, False, WHITE),
        ("Universitas Yatsi Madani · 2026", 14, False, ACCENT),
    ]
    for i, (text, sz, bold, color) in enumerate(lines):
        t = slide.shapes.add_textbox(Inches(0.5), Inches(3.1 + i * 0.55), Inches(9), Inches(0.5))
        p = t.text_frame.paragraphs[0]
        p.text = text
        p.font.size = Pt(sz)
        p.font.bold = bold
        p.font.color.rgb = color
        p.alignment = PP_ALIGN.CENTER


def slide_phones(prs, title, subtitle, images: list[tuple[str, str]], captions: list[str] | None = None):
    """images: list of (filename, label)"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, LIGHT_BG)
    title_bar(slide, title, subtitle)

    n = len(images)
    if n == 1:
        positions = [3.0]
        h = 5.6
    elif n == 2:
        positions = [0.55, 5.05]
        h = 5.5
    else:
        positions = [0.35, 3.45, 6.55]
        h = 5.2

    for i, (fname, _label) in enumerate(images):
        add_phone(slide, SHOTS / fname, positions[i], height=h)
        cap = (captions or [_label for _, _label in images])[i]
        tb = slide.shapes.add_textbox(Inches(positions[i]), Inches(7.05 if h > 5.3 else 7.1), Inches(3.0), Inches(0.35))
        p = tb.text_frame.paragraphs[0]
        p.text = cap
        p.font.size = Pt(12)
        p.font.bold = True
        p.font.color.rgb = PRIMARY
        p.alignment = PP_ALIGN.CENTER


def slide_info(prs, title, subtitle, bullets):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, LIGHT_BG)
    title_bar(slide, title, subtitle)
    box = slide.shapes.add_textbox(Inches(0.55), Inches(1.45), Inches(8.9), Inches(5.5))
    tf = box.text_frame
    tf.word_wrap = True
    for i, item in enumerate(bullets):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = item
        p.font.size = Pt(17)
        p.font.color.rgb = TEXT
        p.space_after = Pt(10)


def slide_thanks(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, PRIMARY_DARK)
    t = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(2))
    tf = t.text_frame
    for i, (text, sz) in enumerate([("Terima Kasih", 44), ("Pertanyaan & Diskusi", 22), ("Muhamad Fajar Ilhami · NIM 23050802", 16)]):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = text
        p.font.size = Pt(sz)
        p.font.bold = i == 0
        p.font.color.rgb = WHITE if i != 1 else ACCENT
        p.alignment = PP_ALIGN.CENTER


def build():
    ensure_screenshots()

    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)

    slide_cover(prs)

    slide_info(prs, "Tentang Aplikasi", "Profil Mahasiswa UYM", [
        "Aplikasi mobile profil digital mahasiswa UYM.",
        "React Native + Expo SDK 54 + TypeScript.",
        "Fitur: Biodata, CV, Pendidikan, Aktivitas, Praktikum.",
        "Developer: Muhamad Fajar Ilhami · NIM 23050802.",
        "Slide berikut menampilkan tampilan layar aplikasi.",
    ])

    slide_phones(prs, "Splash & Login", "Layar awal aplikasi", [
        ("01-splash.png", "Splash Screen"),
        ("02-login-intro.png", "Login — Ketuk Logo"),
        ("03-login-form.png", "Form Masuk Akun"),
    ], ["Splash Screen", "Tap Logo", "Masuk Akun"])

    slide_phones(prs, "Dashboard Home", "Ringkasan profil & jadwal", [
        ("04-home.png", "Dashboard"),
    ], ["Home — Dashboard"])

    slide_phones(prs, "Biodata & Pendidikan", "Profil mahasiswa", [
        ("05-biodata.png", "Biodata"),
        ("06-education.png", "Pendidikan"),
    ], ["Biodata & CV", "Riwayat Pendidikan"])

    slide_phones(prs, "Aktivitas & Praktikum", "Jadwal & modul API", [
        ("07-activities.png", "Aktivitas"),
        ("08-praktikum.png", "Praktikum"),
    ], ["Aktivitas Harian", "Praktikum Recipe"])

    slide_info(prs, "Fitur Lengkap", "Di luar tampilan layar", [
        "Preview & download CV PDF · QR code profil.",
        "Export/import backup JSON · Ganti password.",
        "Notifikasi pengingat jadwal · Dark mode.",
        "Menu Pengaturan (⋮): Tentang, Logout.",
        "Login demo: Username & Password = 23050802.",
    ])

    slide_info(prs, "Teknologi", "Stack pengembangan", [
        "Expo Router · AsyncStorage · Reanimated.",
        "expo-print · expo-image-picker · expo-notifications.",
        "axios (DummyJSON API) · TypeScript.",
        "Dokumentasi: DOKUMENTASI.md",
        "Screenshot: docs/screenshots/",
    ])

    slide_thanks(prs)

    prs.save(str(OUTPUT))
    print(f"Saved: {OUTPUT} ({len(prs.slides)} slides)")


if __name__ == "__main__":
    build()
