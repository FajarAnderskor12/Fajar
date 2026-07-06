# Profil Mahasiswa UYM

Aplikasi mobile **Profil Pribadi Mahasiswa** berbasis **React Native + Expo SDK 54** dengan fitur **Dark Mode**, animasi **Reanimated**, dan modul **Praktikum (Recipe)** dari DummyJSON API.

## Deskripsi

Aplikasi ini menampilkan profil mahasiswa Universitas Yatsi Madani (UYM) meliputi dashboard ringkasan, biodata, riwayat pendidikan, aktivitas harian, CV profesional, dan modul praktikum resep. Semua data profil disimpan lokal; session login dan preferensi tema disimpan dengan AsyncStorage.

**Mahasiswa:** Muhamad Fajar Ilhami — NIM `23050802`

## Fitur

- Splash Screen dengan animasi Fade In (2 detik)
- Login dengan validasi NIM (8 digit) + password + AsyncStorage session
- **Dashboard Home** — sapaan, ringkasan jadwal, shortcut, statistik, pull-to-refresh
- Bottom Tab Navigation: **Home, Biodata, Pendidikan, Aktivitas, Praktikum**
- Edit data: biodata, pendidikan, aktivitas, CV
- Upload foto profil (expo-image-picker)
- **Preview CV** di layar sebelum download (`/cv-preview`)
- Download CV sebagai PDF (expo-print + expo-sharing)
- **QR Code profil** — NIM & kontak (share cepat)
- **Export / Import data** backup JSON
- **Ganti password** dengan validasi ketat (huruf + angka, min. 8 karakter)
- **Pengingat jadwal** via notifikasi lokal (expo-notifications)
- Empty state informatif pada Aktivitas & Dashboard
- Dark Mode toggle dengan persistensi AsyncStorage
- Logout dari header (kanan atas)
- Reset data ke default (halaman Tentang)
- Animasi Reanimated (Fade In, Slide Up, Scale Press)
- Linear Gradient Header
- Search Bar pada halaman Aktivitas
- Modul Praktikum — Featured Recipe + Grid + Detail (DummyJSON API)
- Responsive untuk Android & iOS (Expo Go)

## Navigasi

| Tab / Layar | Keterangan |
|-------------|------------|
| **Home** | Dashboard — profil ringkas, jadwal berikutnya, akses cepat |
| **Biodata** | Data pribadi lengkap + CV + share profil |
| **Pendidikan** | Timeline riwayat pendidikan |
| **Aktivitas** | Jadwal harian + pencarian |
| **Praktikum** | Featured recipe + kategori + link ke grid |
| **Tentang** | Info aplikasi, pengingat jadwal, ganti password, export/import, reset data |
| **Edit** | `/edit/biodata`, `/edit/education`, `/edit/activities`, `/edit/cv` |
| **CV Preview** | `/cv-preview` — pratinjau CV sebelum download |
| **Ganti Password** | `/change-password` |

Setelah login atau splash, aplikasi membuka tab **Home** (`/(tabs)`).

## Struktur Folder

```
app/
  index.tsx               # Splash screen
  login.tsx               # Login
  _layout.tsx             # Root layout (providers)
  (tabs)/
    index.tsx             # Dashboard Home
    biodata.tsx           # Biodata + CV
    education.tsx         # Riwayat pendidikan
    activities.tsx        # Aktivitas harian
    praktikum.tsx         # Featured recipe (praktikum)
    recipe.tsx            # Grid semua resep (hidden tab)
    about.tsx             # Tentang aplikasi (hidden tab)
    cv.tsx                # Redirect ke biodata
    logout.tsx            # Logout handler (hidden tab)
  edit/
    biodata.tsx
    education.tsx
    activities.tsx
    cv.tsx
  cv-preview.tsx          # Preview CV
  change-password.tsx     # Ganti password
  recipe/[id].tsx         # Detail resep

components/               # Header, Button, EmptyState, ProfileQrModal, dll.
context/                  # ThemeContext, DataContext
hooks/                    # useTheme, useRequireAuth
services/                 # storage, dataStorage, authPassword, notifications
utils/                    # generateCvPdf, downloadCvPdf, dataBackup
constants/                # color.ts, layout.ts
data/                     # profile, education, activities, cv, settings
assets/images/            # Logo, foto profil
```

## Cara Instalasi

```bash
npm install
```

## Cara Menjalankan

```bash
npx expo start
```

Scan QR code dengan **Expo Go** di perangkat Android/iOS.

```bash
npm run android   # Android emulator
npm run ios       # iOS simulator
npm run web       # Web browser
```

## Login Demo

| Field    | Value        |
|----------|--------------|
| Username | `23050802`   |
| Password | `23050802` (default) |

Password default = NIM. Setelah diganti via **Tentang → Ganti Password**, password baru harus minimal 8 karakter, mengandung huruf dan angka.

## Dependency Utama

| Package | Fungsi |
|---------|--------|
| expo ~54 | Framework |
| expo-router | Navigasi file-based |
| expo-linear-gradient | Gradient header |
| expo-image-picker | Upload foto profil |
| expo-print | Generate PDF CV |
| expo-sharing | Share / download PDF & backup |
| expo-notifications | Pengingat jadwal aktivitas |
| expo-document-picker | Import backup JSON |
| expo-file-system | Export backup JSON |
| react-native-webview | Preview CV HTML |
| react-native-qrcode-svg | QR code profil |
| @react-native-async-storage/async-storage | Session & data lokal |
| react-native-reanimated | Animasi |
| axios | API Recipe (DummyJSON) |

## Screenshot

> Tambahkan screenshot setelah menjalankan aplikasi di perangkat.

| Splash | Login | Home | Biodata |
|--------|-------|------|---------|
| _screenshot_ | _screenshot_ | _screenshot_ | _screenshot_ |

| Pendidikan | Aktivitas | Praktikum | Tentang |
|------------|-----------|-----------|---------|
| _screenshot_ | _screenshot_ | _screenshot_ | _screenshot_ |

## Author

**Muhamad Fajar Ilhami**  
Universitas Yatsi Madani (UYM) — 2026
