"""Generate PPT lengkap dari dokumentasi Profil Mahasiswa UYM."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

PRIMARY = RGBColor(0x25, 0x63, 0xEB)
PRIMARY_DARK = RGBColor(0x1E, 0x40, 0xAF)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
TEXT = RGBColor(0x1E, 0x29, 0x3B)
LIGHT_BG = RGBColor(0xEF, 0xF6, 0xFF)
ACCENT = RGBColor(0xDB, 0xEA, 0xFE)

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "Profil-Mahasiswa-UYM-Lengkap.pptx"
LOGO = ROOT / "assets" / "images" / "logo.png"


def set_slide_bg(slide, color: RGBColor):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_title_bar(slide, title: str, subtitle: str = ""):
    bar = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(1.35))
    bar.fill.solid()
    bar.fill.fore_color.rgb = PRIMARY
    bar.line.fill.background()

    box = slide.shapes.add_textbox(Inches(0.5), Inches(0.22), Inches(9), Inches(1))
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


def add_bullets(slide, items: list[str], top=1.55, left=0.55, width=8.9, size=17):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(5.5))
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.TOP
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = item
        p.font.size = Pt(size)
        p.font.color.rgb = TEXT
        p.space_after = Pt(8)
        p.level = 0


def add_code_block(slide, lines: list[str], top=1.55):
    box = slide.shapes.add_shape(1, Inches(0.5), Inches(top), Inches(9), Inches(5.3))
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(0xF1, 0xF5, 0xF9)
    box.line.color.rgb = RGBColor(0xBF, 0xDB, 0xFE)

    tb = slide.shapes.add_textbox(Inches(0.65), Inches(top + 0.12), Inches(8.7), Inches(5))
    tf = tb.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.font.size = Pt(13)
        p.font.name = "Consolas"
        p.font.color.rgb = RGBColor(0x33, 0x41, 0x55)
        p.space_after = Pt(2)


def slide_content(prs, title, subtitle, bullets, size=17):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, title, subtitle)
    add_bullets(slide, bullets, size=size)


def slide_two_col(prs, title, subtitle, left_title, left_items, right_title, right_items):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, title, subtitle)

    for x, label, items in [(0.5, left_title, left_items), (5.15, right_title, right_items)]:
        lt = slide.shapes.add_textbox(Inches(x), Inches(1.48), Inches(4.35), Inches(0.35))
        lt.text_frame.text = label
        lt.text_frame.paragraphs[0].font.bold = True
        lt.text_frame.paragraphs[0].font.size = Pt(15)
        lt.text_frame.paragraphs[0].font.color.rgb = PRIMARY
        add_bullets(slide, items, top=1.85, left=x, width=4.35, size=15)


def slide_cover(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, PRIMARY)

    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), Inches(4.15), Inches(1.25), Inches(1.7), Inches(1.7))

    for y, text, sz, bold in [
        (3.25, "Profil Mahasiswa UYM", 38, True),
        (4.05, "Dokumentasi & Presentasi Aplikasi Mobile", 18, False),
        (4.85, "Muhamad Fajar Ilhami", 16, False),
        (5.2, "NIM 23050802 · Teknik Informatika", 14, False),
        (5.55, "Universitas Yatsi Madani · 2026", 14, False),
    ]:
        t = slide.shapes.add_textbox(Inches(0.5), Inches(y), Inches(9), Inches(0.45))
        p = t.text_frame.paragraphs[0]
        p.text = text
        p.font.size = Pt(sz)
        p.font.bold = bold
        p.font.color.rgb = WHITE if bold or y < 4.5 else ACCENT
        p.alignment = PP_ALIGN.CENTER


def slide_thanks(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, PRIMARY_DARK)
    t = slide.shapes.add_textbox(Inches(0.5), Inches(2.4), Inches(9), Inches(2.5))
    tf = t.text_frame
    for i, (text, sz, color) in enumerate([
        ("Terima Kasih", 44, WHITE),
        ("Pertanyaan & Diskusi", 22, ACCENT),
        ("Muhamad Fajar Ilhami · NIM 23050802", 16, WHITE),
        ("React Native + Expo SDK 54 · TypeScript", 13, ACCENT),
    ]):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = text
        p.font.size = Pt(sz)
        p.font.bold = i == 0
        p.font.color.rgb = color
        p.alignment = PP_ALIGN.CENTER


def build():
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)

    slide_cover(prs)

    slide_content(prs, "Daftar Isi", "Outline presentasi", [
        "1. Gambaran Umum & Tujuan",
        "2. Alur Aplikasi (User Flow)",
        "3. Arsitektur Sistem & Struktur Folder",
        "4. Penjelasan Source Code per Layer",
        "5. Model Data & AsyncStorage",
        "6. Autentikasi & Keamanan",
        "7. Implementasi Fitur (PDF, QR, Backup, Notif)",
        "8. Navigasi, Komponen UI, Teknologi",
        "9. Cara Menjalankan & Kesimpulan",
    ])

    slide_content(prs, "Gambaran Umum", "Profil Mahasiswa UYM", [
        "Aplikasi mobile profil digital mahasiswa UYM dalam satu tempat.",
        "Framework: React Native + Expo SDK 54 + TypeScript.",
        "Navigasi: Expo Router (file-based routing).",
        "Data profil disimpan lokal di perangkat (AsyncStorage).",
        "Modul praktikum: REST API DummyJSON (resep).",
        "Developer: Muhamad Fajar Ilhami · NIM 23050802.",
    ])

    slide_content(prs, "Tujuan Aplikasi", "Mengapa dibuat?", [
        "Profil terpusat — biodata, pendidikan, aktivitas, CV dalam satu app.",
        "Portabilitas — berjalan di Android & iOS via Expo Go.",
        "Data lokal — tidak bergantung server untuk data profil.",
        "Praktikum API — belajar HTTP request & JSON parsing.",
        "UX modern — dark mode, animasi Reanimated, dashboard ringkas.",
    ])

    slide_content(prs, "Fitur Aplikasi", "Ringkasan lengkap", [
        "Splash animasi → Login interaktif (tap logo) → Dashboard Home.",
        "5 Tab: Home · Biodata · Pendidikan · Aktivitas · Praktikum.",
        "Edit biodata, pendidikan, aktivitas, CV + upload foto profil.",
        "Preview & download CV PDF · QR code profil · Share profil.",
        "Export/import backup JSON · Ganti password · Notifikasi jadwal.",
        "Menu ⋮: Tentang · Ganti Password · Logout · Dark mode toggle.",
    ], size=16)

    slide_content(prs, "Alur Aplikasi", "User flow", [
        "Splash (2 detik) → cek session AsyncStorage.",
        "  ├─ Belum login → Halaman Login.",
        "  │     ├─ Tahap 1: Logo tengah — ketuk logo.",
        "  │     └─ Tahap 2: Form Masuk Akun (NIM + password).",
        "  └─ Sudah login → Dashboard Home /(tabs).",
        "Navigasi tab + menu ⋮ Pengaturan.",
        "Demo login: Username & Password = 23050802.",
    ], size=16)

    slide_content(prs, "Arsitektur Sistem", "Layered architecture", [
        "UI Layer — app/*.tsx (screens) + components/*.tsx.",
        "Hooks — useTheme, useData, useRequireAuth, useLogout.",
        "Context — ThemeContext (tema) · DataContext (profil global).",
        "Services — storage, dataStorage, authPassword, notifications.",
        "Utils — generateCvPdf, downloadCvPdf, dataBackup.",
        "Data — default seed: profile, education, activities, cv.",
    ], size=16)

    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, LIGHT_BG)
    add_title_bar(slide, "Alur Data", "Bagaimana data mengalir?")
    add_code_block(slide, [
        "User edit form di screen",
        "    ↓",
        "saveProfile() / saveEducation() / ...  [DataContext]",
        "    ↓",
        "dataStorage.save*()  [AsyncStorage]",
        "    ↓",
        "setState() → UI re-render otomatis",
        "",
        "Saat app start:",
        "DataProvider → refresh() → load semua data dari storage",
    ])

    slide_two_col(prs, "Struktur Folder", "Source code project",
        "app/ — Screens",
        [
            "index.tsx → Splash",
            "login.tsx → Login 2 tahap",
            "(tabs)/ → 5 tab utama",
            "edit/ → Form edit data",
            "cv-preview.tsx → Preview CV",
            "change-password.tsx",
            "recipe/[id].tsx → Detail resep",
        ],
        "Lainnya",
        [
            "components/ → UI reusable",
            "context/ → Theme + Data",
            "hooks/ → Custom hooks",
            "services/ → Storage & auth",
            "utils/ → PDF & backup",
            "data/ → Default data",
            "constants/ → Theme & layout",
        ],
    )

    slide_content(prs, "Entry Point", "app/_layout.tsx", [
        "Root layout membungkus seluruh aplikasi dengan providers:",
        "  SafeAreaProvider → ThemeProvider → DataProvider → Stack.",
        "Stack screens: index, login, (tabs), edit, cv-preview, recipe/[id].",
        "StatusBar menyesuaikan dark/light mode.",
        "DataProvider memuat data dari AsyncStorage sebelum render UI.",
    ], size=16)

    slide_two_col(prs, "Source Code — Splash & Login", "Penjelasan implementasi",
        "app/index.tsx — Splash",
        [
            "Animasi Reanimated: fade + scale spring.",
            "Delay 2 detik, cek isLoggedIn().",
            "Redirect ke /login atau /(tabs).",
            "Logo bulat + gradient background.",
        ],
        "app/login.tsx — Login",
        [
            "Tahap 1: AnimatedLoginLogo (tap).",
            "Tahap 2: Form NIM + password.",
            "Validasi: validateUsername(), authPassword.",
            "Simpan session → router.replace('/(tabs)').",
        ],
    )

    slide_content(prs, "Source Code — Dashboard Home", "app/(tabs)/index.tsx", [
        "Header dengan sapaan dinamis (Pagi/Siang/Sore/Malam).",
        "Kartu profil ringkas + avatar (ProfileAvatarPicker).",
        "Jadwal berikutnya: getUpcomingActivities() — filter by jam.",
        "Shortcut: Edit Biodata, Edit CV, Praktikum, Preview CV, QR, Download.",
        "Statistik: jumlah pendidikan, aktivitas, skill CV.",
        "Pull-to-refresh memanggil refresh() dari DataContext.",
    ], size=16)

    slide_two_col(prs, "Modul Profil & Jadwal", "Screen utama",
        "Biodata & CV — biodata.tsx",
        [
            "ProfileCard untuk setiap field biodata.",
            "CvSections: soft/hard skill, organisasi.",
            "Upload foto: expo-image-picker.",
            "Export/import JSON backup.",
            "Preview CV & download PDF.",
        ],
        "Pendidikan & Aktivitas",
        [
            "education.tsx — Timeline pendidikan.",
            "activities.tsx — kartu jadwal harian.",
            "SearchBar filter aktivitas.",
            "EmptyState jika data kosong.",
            "Edit via app/edit/*.tsx.",
        ],
    )

    slide_content(prs, "Modul Praktikum", "API DummyJSON", [
        "praktikum.tsx — Featured recipe + filter kategori tag.",
        "recipe.tsx — Grid semua resep (hidden tab).",
        "recipe/[id].tsx — Detail resep (dynamic route).",
        "HTTP: Axios.get('https://dummyjson.com/recipes').",
        "Type: types/recipe.ts → interface Recipe.",
        "Komponen: RecipeHeader, TagItem, RecipeItem.",
    ], size=16)

    slide_content(prs, "Model Data — ProfileData", "data/profile.ts", [
        "nim, fullName, programStudi, fakultas, universitas.",
        "tempatLahir, tanggalLahir, jenisKelamin, agama.",
        "alamat, phone, email.",
        "hobi[], keahlian[], bahasa[].",
        "citaCita, motto.",
        "VALID_NIM = '23050802' — NIM untuk login.",
    ], size=16)

    slide_two_col(prs, "Model Data Lainnya", "TypeScript interfaces",
        "EducationItem & ActivityItem",
        [
            "Education: id, level, school, jurusan.",
            "  tahunMasuk, tahunLulus, prestasi.",
            "Activity: id, time (08.00), description.",
            "  icon, color, category.",
        ],
        "CvExtraData — data/cv.ts",
        [
            "profilSingkat: string.",
            "softSkill[], hardSkill[].",
            "organisasi[]: name, role, periode.",
            "pengalaman[]: title, company, desc.",
            "linkedin: string.",
        ],
    )

    slide_content(prs, "AsyncStorage — Key Penyimpanan", "services/", [
        "@profil_mahasiswa_auth → session NIM login.",
        "@profil_mahasiswa_theme → 'light' | 'dark'.",
        "@profil_mahasiswa_password → password custom.",
        "@profil_mahasiswa_notifications → on/off.",
        "@profil_mahasiswa_profile → JSON ProfileData.",
        "@profil_mahasiswa_education → JSON EducationItem[].",
        "@profil_mahasiswa_activities → JSON ActivityItem[].",
        "@profil_mahasiswa_cv → JSON CvExtraData.",
        "@profil_mahasiswa_photo → URI foto profil.",
    ], size=15)

    slide_content(prs, "Autentikasi & Keamanan", "Implementasi", [
        "Login: validateUsername() — NIM 8 digit terdaftar.",
        "authPasswordService.validateLogin() — cek password.",
        "Session: storageService.setLoggedIn(nim).",
        "Guard: useRequireAuth() di setiap screen private.",
        "Ganti password: min 8 char, huruf + angka, konfirmasi.",
        "Logout: Alert → clear session → /login.",
    ], size=16)

    slide_two_col(prs, "Implementasi Fitur", "Detail teknis",
        "CV PDF & Preview",
        [
            "generateCvPdf.ts → buildCvHtml().",
            "downloadCvPdf.ts → expo-print.",
            "Sharing via expo-sharing.",
            "cv-preview.tsx → WebView HTML.",
        ],
        "QR · Backup · Notif",
        [
            "ProfileQrModal → qrcode-svg.",
            "dataBackup.ts → export/import JSON.",
            "expo-document-picker + file-system.",
            "notifications.ts → expo-notifications.",
            "Schedule jadwal aktivitas hari ini.",
        ],
    )

    slide_content(prs, "DataContext", "context/DataContext.tsx — State global", [
        "State: profile, education, activities, cv, photoUri.",
        "refresh() — load semua data dari AsyncStorage.",
        "saveProfile(), saveEducation(), saveActivities(), saveCv().",
        "savePhotoUri() — URI foto dari image picker.",
        "resetAllData() — hapus storage + reset password.",
        "importData(payload) — restore dari backup JSON.",
        "isReady gate — tampilkan Loading sampai data siap.",
    ], size=15)

    slide_content(prs, "Navigasi — Expo Router", "File = Route", [
        "app/index.tsx → / (Splash).",
        "app/login.tsx → /login.",
        "app/(tabs)/index.tsx → /(tabs) (Home default).",
        "app/(tabs)/biodata.tsx → /(tabs)/biodata.",
        "app/edit/biodata.tsx → /edit/biodata.",
        "app/recipe/[id].tsx → /recipe/5 (dynamic).",
        "Hidden tabs (href: null): about, recipe, cv, logout.",
    ], size=16)

    slide_content(prs, "Komponen UI Reusable", "components/", [
        "Header + HeaderSettingsMenu (menu ⋮).",
        "Button, Input, Loading, SectionTitle.",
        "ProfileCard, ActivityCard, EducationCard, CvSections.",
        "AnimatedLoginLogo, AnimatedSlideUp, AnimatedFadeIn.",
        "EmptyState, ProfileQrModal, ProfileAvatarPicker.",
        "ThemeToggle, ScalePressable, SearchBar.",
    ], size=16)

    slide_two_col(prs, "Teknologi & Dependency", "Stack pengembangan",
        "Core",
        [
            "React Native 0.81 + Expo SDK 54.",
            "TypeScript 5.9.",
            "Expo Router 6 — navigasi.",
            "Reanimated 4 — animasi.",
            "AsyncStorage — data lokal.",
        ],
        "Fitur Packages",
        [
            "expo-linear-gradient — header.",
            "expo-image-picker — foto profil.",
            "expo-print + expo-sharing — PDF.",
            "expo-notifications — jadwal.",
            "axios — API recipe.",
            "react-native-webview — preview CV.",
            "react-native-qrcode-svg — QR profil.",
        ],
    )

    slide_content(prs, "Cara Menjalankan", "Instalasi & demo", [
        "1. npm install",
        "2. npx expo start",
        "3. Scan QR code dengan Expo Go (Android/iOS).",
        "4. Login: Username = 23050802, Password = 23050802.",
        "5. npm run android / npm run ios — emulator.",
        "Dokumentasi lengkap: DOKUMENTASI.md di root project.",
    ])

    slide_content(prs, "Kesimpulan", "Penutup materi", [
        "Aplikasi Profil Mahasiswa UYM mengintegrasikan profil digital lengkap.",
        "Arsitektur modular: UI → Context → Services → Storage.",
        "Fitur CV PDF, QR, backup, notifikasi meningkatkan utilitas praktis.",
        "Source code terstruktur dengan Expo Router & TypeScript.",
        "Siap untuk demo, presentasi, dan pengembangan lanjutan.",
    ])

    slide_thanks(prs)

    prs.save(str(OUTPUT))
    print(f"Saved: {OUTPUT} ({len(prs.slides)} slides)")


if __name__ == "__main__":
    build()
