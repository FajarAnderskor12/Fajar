"""Generate mockup screenshots matching app UI (Pillow)."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "screenshots"
LOGO = ROOT / "assets" / "images" / "logo.png"

W, H = 390, 780
PRIMARY = (37, 99, 235)
PRIMARY2 = (96, 165, 250)
BG = (239, 246, 255)
WHITE = (255, 255, 255)
TEXT = (30, 41, 59)
MUTED = (100, 116, 139)
BORDER = (191, 219, 254)

NAME = "Muhamad Fajar Ilhami"
NIM = "23050802"
PRODI = "Teknik Informatika"
UNIV = "Universitas Yatsi Madani"


def font(size: int, bold: bool = False):
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def gradient_bg(draw: ImageDraw.ImageDraw, h: int = H):
    for y in range(h):
        t = y / max(h - 1, 1)
        r = int(PRIMARY[0] + (PRIMARY2[0] - PRIMARY[0]) * t)
        g = int(PRIMARY[1] + (PRIMARY2[1] - PRIMARY[1]) * t)
        b = int(PRIMARY[2] + (PRIMARY2[2] - PRIMARY[2]) * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b))


def rounded_rect(draw, xy, radius, fill, outline=None):
    x0, y0, x1, y1 = xy
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline)


def paste_logo(img: Image.Image, cx: int, cy: int, size: int):
    if not LOGO.exists():
        d = ImageDraw.Draw(img)
        d.ellipse([cx - size // 2, cy - size // 2, cx + size // 2, cy + size // 2], fill=WHITE)
        t = font(28, True)
        d.text((cx - 28, cy - 16), "MFI", fill=PRIMARY, font=t)
        return
    logo = Image.open(LOGO).convert("RGBA").resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size, size], fill=255)
    logo.putalpha(mask)
    img.paste(logo, (cx - size // 2, cy - size // 2), logo)


def header(draw, title: str, subtitle: str = ""):
    gradient_bg(draw, 120)
    draw.text((W // 2, 36), title, fill=WHITE, font=font(20, True), anchor="mm")
    if subtitle:
        draw.text((W // 2, 62), subtitle, fill=(219, 234, 254), font=font(12), anchor="mm")
    draw.ellipse([W - 44, 24, W - 12, 56], fill=(255, 255, 255, 60))
    draw.text((W - 28, 40), "⋮", fill=WHITE, font=font(18, True), anchor="mm")


def tab_bar(draw, active: int):
    y = H - 64
    rounded_rect(draw, (0, y, W, H), 0, BG, BORDER)
    draw.line([(0, y), (W, y)], fill=BORDER, width=1)
    tabs = ["Home", "Biodata", "Pendidikan", "Aktivitas", "Praktikum"]
    icons = ["⌂", "👤", "🎓", "📅", "🍽"]
    step = W / len(tabs)
    for i, (label, icon) in enumerate(zip(tabs, icons)):
        cx = int(step * i + step / 2)
        color = PRIMARY if i == active else MUTED
        draw.text((cx, y + 14), icon, fill=color, font=font(14), anchor="mm")
        draw.text((cx, y + 36), label, fill=color, font=font(8, i == active), anchor="mm")


def save(img: Image.Image, name: str):
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / name
    img.save(path, "PNG")
    print(f"  {path.name}")


def screen_splash():
    img = Image.new("RGB", (W, H), PRIMARY)
    draw = ImageDraw.Draw(img)
    gradient_bg(draw)
    paste_logo(img, W // 2, 220, 110)
    draw.text((W // 2, 310), "Profil Mahasiswa UYM", fill=WHITE, font=font(18, True), anchor="mm")
    draw.text((W // 2, 340), NAME, fill=(219, 234, 254), font=font(13), anchor="mm")
    draw.text((W // 2, 400), "Memuat aplikasi...", fill=(219, 234, 254), font=font(12), anchor="mm")
    save(img, "01-splash.png")


def screen_login_intro():
    img = Image.new("RGB", (W, H), PRIMARY)
    draw = ImageDraw.Draw(img)
    gradient_bg(draw)
    paste_logo(img, W // 2, 260, 100)
    draw.text((W // 2, 350), "Profil Mahasiswa UYM", fill=WHITE, font=font(18, True), anchor="mm")
    draw.text((W // 2, 378), UNIV, fill=(219, 234, 254), font=font(12), anchor="mm")
    draw.text((W // 2, 430), "Ketuk logo untuk masuk", fill=WHITE, font=font(14, True), anchor="mm")
    save(img, "02-login-intro.png")


def screen_login_form():
    img = Image.new("RGB", (W, H), PRIMARY)
    draw = ImageDraw.Draw(img)
    gradient_bg(draw, 280)
    paste_logo(img, W // 2, 130, 72)
    draw.text((W // 2, 190), "Profil Mahasiswa UYM", fill=WHITE, font=font(16, True), anchor="mm")
    rounded_rect(draw, (16, 230, W - 16, H - 24), 28, WHITE)
    draw.text((W // 2, 270), "Masuk Akun", fill=TEXT, font=font(18, True), anchor="mm")
    draw.text((W // 2, 295), "NIM sebagai username & password", fill=MUTED, font=font(11), anchor="mm")
    rounded_rect(draw, (32, 320, W - 32, 365), 12, BG, BORDER)
    draw.text((44, 332), "Username (NIM)", fill=MUTED, font=font(9))
    draw.text((44, 348), NIM, fill=TEXT, font=font(13))
    rounded_rect(draw, (32, 380, W - 32, 425), 12, BG, BORDER)
    draw.text((44, 392), "Password", fill=MUTED, font=font(9))
    draw.text((44, 408), "••••••••", fill=TEXT, font=font(13))
    rounded_rect(draw, (32, 445, W - 32, 490), 14, PRIMARY)
    draw.text((W // 2, 468), "Login", fill=WHITE, font=font(15, True), anchor="mm")
    save(img, "03-login-form.png")


def screen_home():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    header(draw, "Dashboard", "Selamat Pagi")
    rounded_rect(draw, (16, 132, W - 16, 220), 18, WHITE)
    paste_logo(img, 58, 176, 56)
    draw.text((100, 152), "Selamat Pagi 👋", fill=MUTED, font=font(10))
    draw.text((100, 170), NAME, fill=TEXT, font=font(14, True))
    draw.text((100, 192), f"NIM {NIM}", fill=PRIMARY, font=font(11, True))
    draw.text((100, 208), PRODI, fill=MUTED, font=font(10))
    draw.text((24, 236), "Jadwal Berikutnya", fill=TEXT, font=font(13, True))
    for i, (time, desc, color) in enumerate([
        ("08.00", "Perkuliahan", (139, 92, 246)),
        ("12.00", "Istirahat", (16, 185, 129)),
        ("13.00", "Praktikum", (139, 92, 246)),
    ]):
        y = 260 + i * 58
        rounded_rect(draw, (16, y, W - 16, y + 50), 14, WHITE)
        rounded_rect(draw, (28, y + 12, 78, y + 38), 10, (*color, 40) if len(color) == 3 else color)
        draw.text((53, y + 25), time, fill=color, font=font(10, True), anchor="mm")
        draw.text((92, y + 18), desc, fill=TEXT, font=font(12, True))
        draw.text((92, y + 34), "Kuliah", fill=MUTED, font=font(9))
    draw.text((24, 440), "Akses Cepat", fill=TEXT, font=font(13, True))
    shortcuts = ["Edit\nBiodata", "Edit\nCV", "Praktikum", "Preview\nCV"]
    for i, label in enumerate(shortcuts):
        col, row = i % 2, i // 2
        x = 16 + col * 186
        y = 462 + row * 88
        rounded_rect(draw, (x, y, x + 172, y + 76), 16, WHITE)
        draw.multiline_text((x + 86, y + 38), label, fill=TEXT, font=font(11, True), anchor="mm", align="center")
    tab_bar(draw, 0)
    save(img, "04-home.png")


def screen_biodata():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    header(draw, "Biodata & CV", NAME)
    rounded_rect(draw, (16, 132, W - 16, 280), 18, WHITE)
    paste_logo(img, W // 2, 180, 72)
    draw.text((W // 2, 230), NAME, fill=TEXT, font=font(16, True), anchor="mm")
    draw.text((W // 2, 252), f"NIM: {NIM}", fill=MUTED, font=font(11), anchor="mm")
    draw.text((W // 2, 270), PRODI, fill=PRIMARY, font=font(10), anchor="mm")
    fields = [("NIM", NIM), ("Program Studi", PRODI), ("Email", "fajar.ilhami@student.uym.ac.id"), ("Telepon", "081234567890")]
    for i, (label, val) in enumerate(fields):
        y = 296 + i * 62
        rounded_rect(draw, (16, y, W - 16, y + 52), 14, WHITE)
        draw.text((28, y + 10), label, fill=MUTED, font=font(9))
        draw.text((28, y + 28), val[:28], fill=TEXT, font=font(11, True))
    tab_bar(draw, 1)
    save(img, "05-biodata.png")


def screen_education():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    header(draw, "Riwayat Pendidikan", "Timeline pendidikan")
    items = [
        ("Kuliah", UNIV, "2023 — Sekarang", PRIMARY),
        ("SMA", "SMAN 1 Bekasi", "2020 — 2023", (16, 185, 129)),
        ("SMP", "SMP Negeri 2 Bekasi", "2017 — 2020", (245, 158, 11)),
    ]
    for i, (level, school, year, color) in enumerate(items):
        y = 140 + i * 100
        draw.line([(36, y + 20), (36, y + 90)], fill=BORDER, width=3)
        draw.ellipse([24, y + 8, 48, y + 32], fill=color)
        rounded_rect(draw, (60, y, W - 16, y + 82), 14, WHITE)
        draw.text((72, y + 12), level, fill=color, font=font(12, True))
        draw.text((72, y + 32), school, fill=TEXT, font=font(11, True))
        draw.text((72, y + 52), year, fill=MUTED, font=font(10))
    tab_bar(draw, 2)
    save(img, "06-education.png")


def screen_activities():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    header(draw, "Aktivitas Harian", "Kuliah & kegiatan")
    rounded_rect(draw, (16, 132, W - 16, 168), 12, WHITE, BORDER)
    draw.text((32, 150), "🔍  Cari aktivitas...", fill=MUTED, font=font(12))
    acts = activitiesData = [
        ("05.00", "Bangun", (245, 158, 11)),
        ("08.00", "Perkuliahan", (139, 92, 246)),
        ("12.00", "Istirahat", (16, 185, 129)),
        ("13.00", "Praktikum", (139, 92, 246)),
    ]
    for i, (time, desc, color) in enumerate(acts):
        y = 182 + i * 58
        rounded_rect(draw, (16, y, W - 16, y + 50), 14, WHITE)
        rounded_rect(draw, (28, y + 12, 78, y + 38), 10, color)
        draw.text((53, y + 25), time, fill=WHITE, font=font(9, True), anchor="mm")
        draw.text((92, y + 25), desc, fill=TEXT, font=font(12, True), anchor="lm")
    tab_bar(draw, 3)
    save(img, "07-activities.png")


def screen_praktikum():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    header(draw, "Praktikum Kelas", "Featured Recipe")
    draw.text((24, 132), "Featured Recipe", fill=TEXT, font=font(15, True))
    tags = ["All", "Breakfast", "Lunch", "Dinner"]
    for i, tag in enumerate(tags):
        x = 16 + i * 78
        fill = PRIMARY if i == 0 else WHITE
        tc = WHITE if i == 0 else MUTED
        rounded_rect(draw, (x, 158, x + 70, 188), 20, fill, BORDER if i else None)
        draw.text((x + 35, 173), tag, fill=tc, font=font(9, i == 0), anchor="mm")
    rounded_rect(draw, (16, 200, W - 16, 380), 18, WHITE)
    rounded_rect(draw, (16, 200, W - 16, 300), 18, (191, 219, 254))
    draw.text((W // 2, 250), "🍳", fill=TEXT, font=font(40), anchor="mm")
    draw.text((28, 312), "Classic Margherita Pizza", fill=TEXT, font=font(13, True))
    draw.text((28, 334), "⏱ 35 menit", fill=MUTED, font=font(10))
    draw.text((28, 356), "Lihat Detail →", fill=PRIMARY, font=font(11, True))
    draw.text((24, 396), "Resep Lainnya", fill=TEXT, font=font(13, True))
    for i in range(2):
        x = 16 + i * 186
        rounded_rect(draw, (x, 420, x + 172, 560), 14, WHITE)
        rounded_rect(draw, (x, 420, x + 172, 500), 14, (219, 234, 254))
        draw.text((x + 86, 460), "🥗", fill=TEXT, font=font(28), anchor="mm")
        draw.text((x + 86, 520), f"Resep {i + 2}", fill=TEXT, font=font(10, True), anchor="mm")
    tab_bar(draw, 4)
    save(img, "08-praktikum.png")


def generate_all():
    print("Generating app mockup screenshots...")
    screen_splash()
    screen_login_intro()
    screen_login_form()
    screen_home()
    screen_biodata()
    screen_education()
    screen_activities()
    screen_praktikum()
    print(f"Done -> {OUT}")


if __name__ == "__main__":
    generate_all()
