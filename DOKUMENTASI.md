# Dokumentasi Lengkap — Profil Mahasiswa UYM

**Aplikasi:** Profil Pribadi Mahasiswa  
**Developer:** Muhamad Fajar Ilhami  
**NIM:** 23050802  
**Program Studi:** Teknik Informatika  
**Universitas:** Universitas Yatsi Madani (UYM)  
**Framework:** React Native + Expo SDK 54 + TypeScript  

---

## Daftar Isi

1. [Gambaran Umum](#1-gambaran-umum)
2. [Alur Aplikasi](#2-alur-aplikasi)
3. [Arsitektur Sistem](#3-arsitektur-sistem)
4. [Struktur Folder & Source Code](#4-struktur-folder--source-code)
5. [Penjelasan Layer per Layer](#5-penjelasan-layer-per-layer)
6. [Model Data](#6-model-data)
7. [Penyimpanan Data (AsyncStorage)](#7-penyimpanan-data-asyncstorage)
8. [Autentikasi & Keamanan](#8-autentikasi--keamanan)
9. [Fitur Utama — Implementasi](#9-fitur-utama--implementasi)
10. [Navigasi (Expo Router)](#10-navigasi-expo-router)
11. [Komponen UI Reusable](#11-komponen-ui-reusable)
12. [Cara Menjalankan](#12-cara-menjalankan)
13. [Dependency](#13-dependency)

---

## 1. Gambaran Umum

**Profil Mahasiswa UYM** adalah aplikasi mobile yang menampilkan profil digital mahasiswa secara lengkap dalam satu tempat. Aplikasi ini dibangun sebagai proyek praktikum mobile development menggunakan **Expo Router** untuk navigasi berbasis file.

### Tujuan Aplikasi

| Tujuan | Keterangan |
|--------|------------|
| Profil terpusat | Biodata, pendidikan, aktivitas, dan CV dalam satu app |
| Portabilitas | Berjalan di Android & iOS via Expo Go |
| Data lokal | Profil disimpan di perangkat (AsyncStorage) |
| Praktikum API | Modul resep menggunakan REST API DummyJSON |
| UX modern | Dark mode, animasi, dashboard ringkas |

### Fitur Ringkas

- Splash screen animasi → Login interaktif (tap logo) → Dashboard Home
- 5 tab: **Home, Biodata, Pendidikan, Aktivitas, Praktikum**
- Edit semua data profil + upload foto
- Preview & download CV PDF, QR code profil
- Export/import backup JSON, ganti password, notifikasi jadwal
- Menu pengaturan (⋮): Tentang, Ganti Password, Logout

---

## 2. Alur Aplikasi

```
[Splash 2 detik]
       │
       ├── Belum login ──► [Login]
       │                      │
       │                      ├── Tahap 1: Logo tengah (ketuk logo)
       │                      └── Tahap 2: Form Masuk Akun
       │                              │
       └── Sudah login ◄──────────────┘
               │
               ▼
        [Dashboard Home /(tabs)]
               │
    ┌──────────┼──────────┬──────────┬──────────┐
    ▼          ▼          ▼          ▼          ▼
 Biodata   Pendidikan  Aktivitas  Praktikum  Menu ⋮
                                              ├─ Tentang
                                              ├─ Ganti Password
                                              └─ Logout
```

### Login Demo

| Field | Nilai |
|-------|-------|
| Username | `23050802` |
| Password | `23050802` (default = NIM) |

---

## 3. Arsitektur Sistem

Aplikasi menggunakan pola **layered architecture** dengan React Context untuk state global.

```mermaid
flowchart TB
    subgraph UI["Layer UI (Screens & Components)"]
        APP[app/*.tsx]
        COMP[components/*.tsx]
    end

    subgraph HOOKS["Layer Hooks"]
        useTheme[useTheme]
        useData[useData]
        useRequireAuth[useRequireAuth]
        useLogout[useLogout]
    end

    subgraph CONTEXT["Layer Context"]
        ThemeCtx[ThemeContext]
        DataCtx[DataContext]
    end

    subgraph SERVICES["Layer Services"]
        storage[storage.ts - session & tema]
        dataStorage[dataStorage.ts - profil]
        authPw[authPassword.ts]
        notif[notifications.ts]
    end

    subgraph UTILS["Layer Utils"]
        pdf[generateCvPdf / downloadCvPdf]
        backup[dataBackup.ts]
    end

    subgraph DATA["Layer Data (Default)"]
        profile[data/profile.ts]
        edu[data/education.ts]
        act[data/activities.ts]
        cv[data/cv.ts]
    end

    APP --> COMP
    APP --> HOOKS
    HOOKS --> CONTEXT
    CONTEXT --> SERVICES
    SERVICES --> DATA
    APP --> UTILS
    UTILS --> SERVICES
```

### Prinsip Alur Data

1. **Default data** ada di folder `data/` (fallback jika belum pernah disimpan)
2. **DataContext** memuat data dari AsyncStorage saat app start
3. Screen memanggil `useData()` untuk baca/tulis data
4. Setiap `save*` menulis ke AsyncStorage lalu update state React
5. **ThemeContext** mengelola light/dark mode secara terpisah

---

## 4. Struktur Folder & Source Code

```
recipe-app/
├── app/                          # SCREEN — Expo Router (file = route)
│   ├── _layout.tsx               # Root layout + providers
│   ├── index.tsx                 # Splash screen
│   ├── login.tsx                 # Halaman login (2 tahap)
│   ├── cv-preview.tsx            # Preview CV (WebView HTML)
│   ├── change-password.tsx       # Ganti password
│   ├── (tabs)/                   # Bottom tab navigation
│   │   ├── _layout.tsx           # Konfigurasi 5 tab
│   │   ├── index.tsx             # Dashboard Home
│   │   ├── biodata.tsx           # Biodata + CV
│   │   ├── education.tsx         # Riwayat pendidikan
│   │   ├── activities.tsx        # Aktivitas harian
│   │   ├── praktikum.tsx         # Featured recipe
│   │   ├── recipe.tsx            # Grid resep (hidden tab)
│   │   ├── about.tsx             # Tentang app (hidden tab)
│   │   ├── cv.tsx                # Redirect ke biodata
│   │   └── logout.tsx            # Handler logout (hidden)
│   ├── edit/                     # Stack edit data
│   │   ├── _layout.tsx
│   │   ├── biodata.tsx
│   │   ├── education.tsx
│   │   ├── activities.tsx
│   │   └── cv.tsx
│   └── recipe/[id].tsx           # Detail resep (dynamic route)
│
├── components/                   # Komponen UI reusable
│   ├── Header.tsx                # Header gradient + theme + menu
│   ├── HeaderSettingsMenu.tsx    # Menu ⋮ pengaturan
│   ├── AnimatedLoginLogo.tsx     # Logo login animasi
│   ├── ProfileAvatarPicker.tsx   # Upload foto profil
│   ├── ProfileQrModal.tsx        # Modal QR code
│   ├── EmptyState.tsx            # Empty state ilustratif
│   ├── Button.tsx, Input.tsx     # Form controls
│   ├── ActivityCard.tsx          # Kartu aktivitas
│   ├── EducationCard.tsx         # Kartu pendidikan
│   ├── CvSections.tsx            # Tampilan CV
│   └── ...                       # Animasi, Loading, dll.
│
├── context/
│   ├── ThemeContext.tsx          # Dark/light mode
│   └── DataContext.tsx           # State profil global
│
├── hooks/
│   ├── useTheme.ts               # Akses theme
│   ├── useRequireAuth.ts         # Guard halaman private
│   └── useLogout.ts              # Logout + konfirmasi
│
├── services/
│   ├── storage.ts                # Session login + preferensi tema
│   ├── dataStorage.ts            # CRUD data profil (AsyncStorage)
│   ├── authPassword.ts           # Validasi & ganti password
│   └── notifications.ts          # Pengingat jadwal lokal
│
├── utils/
│   ├── generateCvPdf.ts          # HTML template CV
│   ├── downloadCvPdf.ts          # Generate & share PDF
│   └── dataBackup.ts             # Export/import JSON
│
├── data/                         # Data default (seed)
│   ├── profile.ts                # Biodata Muhamad Fajar Ilhami
│   ├── education.ts              # Riwayat pendidikan
│   ├── activities.ts             # Jadwal harian
│   ├── cv.ts                     # Data CV tambahan
│   └── settings.ts               # Info aplikasi
│
├── constants/
│   ├── colors.ts                 # Light & dark theme
│   ├── color.ts                  # Warna legacy (recipe module)
│   └── layout.ts                 # Radius, padding, margin
│
├── types/
│   └── recipe.ts                 # TypeScript interface Recipe
│
└── assets/images/                # Logo, foto profil
```

---

## 5. Penjelasan Layer per Layer

### 5.1 Entry Point — `app/_layout.tsx`

File ini adalah **root** aplikasi. Fungsinya:

```tsx
SafeAreaProvider
  └── ThemeProvider          // Muat & simpan tema dark/light
        └── DataProvider     // Muat semua data profil dari storage
              └── Stack Navigator (Expo Router)
                    ├── index      → Splash
                    ├── login      → Login
                    ├── (tabs)     → Main app
                    ├── edit/*     → Form edit
                    ├── cv-preview → Preview CV
                    └── recipe/[id]→ Detail resep
```

**Source code kunci:** Provider dibungkus dari luar ke dalam agar semua screen bisa akses `useTheme()` dan `useData()`.

---

### 5.2 Splash — `app/index.tsx`

| Aspek | Implementasi |
|-------|--------------|
| Animasi | Reanimated: `opacity` fade + `scale` spring |
| Durasi | 2 detik sebelum navigasi |
| Logic | Cek `storageService.isLoggedIn()` |
| Redirect | Login jika belum auth, `/(tabs)` jika sudah |

---

### 5.3 Login — `app/login.tsx`

Login **2 tahap**:

**Tahap 1 — Intro (`showForm = false`)**
- Logo besar di tengah (`AnimatedLoginLogo` size `large`)
- Judul app + teks "Ketuk logo untuk masuk"
- User harus tap logo untuk lanjut

**Tahap 2 — Form (`showForm = true`)**
- Logo mengecil, form putih slide-up
- Validasi username (8 digit NIM) & password
- Auth via `authPasswordService.validateLogin()`
- Simpan session: `storageService.setLoggedIn(nim)`

**Komponen pendukung:** `components/AnimatedLoginLogo.tsx`
- Cincin berputar (dashed border)
- Animasi float (naik-turun)
- Pulse glow
- Press feedback (scale saat ditekan)

---

### 5.4 Dashboard Home — `app/(tabs)/index.tsx`

| Bagian | Fungsi |
|--------|--------|
| Header | Sapaan dinamis (Pagi/Siang/Sore/Malam) |
| Profil ringkas | Avatar, nama, NIM, prodi |
| Jadwal berikutnya | 3 aktivitas mendatang berdasarkan jam |
| Akses cepat | Shortcut ke edit, praktikum, preview CV, QR, download |
| Statistik | Jumlah pendidikan, aktivitas, skill CV |
| Pull-to-refresh | `refresh()` dari DataContext |

**Fungsi helper:**
```typescript
getUpcomingActivities(activities, 3)
// Filter aktivitas yang jam-nya >= jam sekarang
// Jika semua sudah lewat, tampilkan dari awal
```

---

### 5.5 Biodata — `app/(tabs)/biodata.tsx`

Menampilkan:
- Foto profil (`ProfileAvatarPicker`) — tap ganti, long press reset
- Semua field biodata via `ProfileCard`
- Section CV via `CvSections`
- Tombol: Edit, Share, Preview CV, QR, Download PDF, Export/Import

**Upload foto:** `expo-image-picker` → URI disimpan AsyncStorage → ditampilkan di avatar

---

### 5.6 Edit Screens — `app/edit/*.tsx`

Semua form edit menggunakan pola yang sama:
1. `useData()` ambil data saat ini
2. Form state lokal (`useState`)
3. Validasi input
4. `saveProfile()` / `saveEducation()` / dll. saat submit
5. `router.back()` setelah berhasil

Layout wrapper: `components/EditFormLayout.tsx` (header back, tanpa menu logout)

---

### 5.7 Praktikum — `app/(tabs)/praktikum.tsx`

Modul terpisah dari profil — mengonsumsi **REST API**:

```typescript
const response = await Axios.get('https://dummyjson.com/recipes');
setRecipes(response.data.recipes);
```

| Screen | Route | Fungsi |
|--------|-------|--------|
| Featured | `(tabs)/praktikum` | Resep utama + filter tag |
| Grid | `(tabs)/recipe` | Semua resep (hidden tab) |
| Detail | `recipe/[id]` | Detail satu resep |

Type data: `types/recipe.ts` → interface `Recipe`

---

## 6. Model Data

### ProfileData — `data/profile.ts`

```typescript
type ProfileData = {
  nim: string;
  fullName: string;
  programStudi: string;
  fakultas: string;
  universitas: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  agama: string;
  alamat: string;
  phone: string;
  email: string;
  hobi: string[];
  keahlian: string[];
  bahasa: string[];
  citaCita: string;
  motto: string;
};
```

**NIM valid login:** `VALID_NIM = '23050802'`

### EducationItem — `data/education.ts`

```typescript
type EducationItem = {
  id: string;
  level: string;      // SD, SMP, SMA, Kuliah
  school: string;
  jurusan?: string;
  tahunMasuk: string;
  tahunLulus: string;
  prestasi?: string;
};
```

### ActivityItem — `data/activities.ts`

```typescript
type ActivityItem = {
  id: string;
  time: string;         // Format "08.00"
  description: string;
  icon: IoniconsName;
  color: string;
  category: string;
};
```

### CvExtraData — `data/cv.ts`

```typescript
type CvExtraData = {
  profilSingkat: string;
  softSkill: string[];
  hardSkill: string[];
  organisasi: OrgItem[];
  pengalaman: ExpItem[];
  linkedin: string;
};
```

---

## 7. Penyimpanan Data (AsyncStorage)

### Session & Preferensi — `services/storage.ts`

| Key | Isi |
|-----|-----|
| `@profil_mahasiswa_auth` | NIM user yang login |
| `@profil_mahasiswa_theme` | `'light'` atau `'dark'` |

### Data Profil — `services/dataStorage.ts`

| Key | Isi |
|-----|-----|
| `@profil_mahasiswa_profile` | JSON ProfileData |
| `@profil_mahasiswa_education` | JSON EducationItem[] |
| `@profil_mahasiswa_activities` | JSON ActivityItem[] |
| `@profil_mahasiswa_cv` | JSON CvExtraData |
| `@profil_mahasiswa_photo` | URI string foto profil |

### Password — `services/authPassword.ts`

| Key | Isi |
|-----|-----|
| `@profil_mahasiswa_password` | Password custom (default: NIM) |

### Notifikasi — `services/notifications.ts`

| Key | Isi |
|-----|-----|
| `@profil_mahasiswa_notifications` | `'true'` / `'false'` |

**Alur simpan data:**
```
User edit form
    → saveProfile(data)        [DataContext]
        → dataStorage.saveProfile(data)   [AsyncStorage]
        → setProfile(data)                [React state]
    → UI otomatis re-render
```

---

## 8. Autentikasi & Keamanan

### Flow Login

```
Input username + password
    → validateUsername()     // 8 digit, NIM terdaftar
    → authPasswordService.validateLogin()
        → bandingkan dengan password di storage (default NIM)
    → storageService.setLoggedIn(nim)
    → router.replace('/(tabs)')
```

### Guard Halaman Private — `hooks/useRequireAuth.ts`

Setiap screen tab memanggil `useRequireAuth()`:
```typescript
useFocusEffect(() => {
  if (!isLoggedIn) router.replace('/login');
});
```

### Ganti Password — `app/change-password.tsx`

Validasi password baru:
- Minimal 8 karakter
- Harus ada huruf dan angka
- Tidak boleh sama dengan username (NIM)
- Konfirmasi password harus cocok

### Logout — `hooks/useLogout.ts`

```
Alert konfirmasi → storageService.logout() → router.replace('/login')
```

Akses via menu **⋮ Pengaturan** di header.

---

## 9. Fitur Utama — Implementasi

### 9.1 Download CV PDF

```
utils/generateCvPdf.ts  → buildCvHtml(profile, education, cv)
utils/downloadCvPdf.ts  → Print.printToFileAsync({ html })
                        → Sharing.shareAsync(uri)
```

Package: `expo-print`, `expo-sharing`

### 9.2 Preview CV

`app/cv-preview.tsx` menampilkan HTML yang sama via `react-native-webview`, dengan tombol download di footer.

### 9.3 QR Code Profil

`components/ProfileQrModal.tsx` — generate QR dari JSON:
```json
{ "name", "nim", "email", "phone", "program", "university" }
```
Package: `react-native-qrcode-svg`

### 9.4 Export / Import Backup

`utils/dataBackup.ts`:
- **Export:** JSON → file cache → share via `expo-sharing`
- **Import:** pick file via `expo-document-picker` → parse → `importData()` di DataContext

Format backup:
```typescript
type BackupPayload = {
  version: 1;
  exportedAt: string;
  profile, education, activities, cv, photoUri;
};
```

### 9.5 Notifikasi Jadwal

`services/notifications.ts`:
1. User aktifkan toggle di halaman Tentang
2. Request permission notifikasi
3. Schedule notifikasi per aktivitas yang jam-nya belum lewat hari ini
4. Re-sync saat aktivitas diupdate

Package: `expo-notifications`

### 9.6 Dark Mode

`context/ThemeContext.tsx`:
- Load preferensi dari AsyncStorage saat start
- `toggleTheme()` → simpan + update state
- Semua komponen pakai `useTheme()` → `theme.background`, `theme.text`, dll.

---

## 10. Navigasi (Expo Router)

Expo Router menggunakan **file-based routing** — nama file = path URL.

| File | Route | Keterangan |
|------|-------|------------|
| `app/index.tsx` | `/` | Splash |
| `app/login.tsx` | `/login` | Login |
| `app/(tabs)/index.tsx` | `/(tabs)` | Home (default tab) |
| `app/(tabs)/biodata.tsx` | `/(tabs)/biodata` | Biodata |
| `app/edit/biodata.tsx` | `/edit/biodata` | Edit biodata |
| `app/recipe/[id].tsx` | `/recipe/5` | Dynamic ID |
| `app/(tabs)/about.tsx` | `/(tabs)/about` | Hidden (`href: null`) |

**Hidden tabs** tidak muncul di bottom bar tapi tetap bisa diakses via `router.push()`.

**Menu Pengaturan (⋮):**
- Tentang Aplikasi → `/(tabs)/about`
- Ganti Password → `/change-password`
- Logout → konfirmasi + clear session

---

## 11. Komponen UI Reusable

| Komponen | File | Fungsi |
|----------|------|--------|
| Header | `Header.tsx` | Gradient bar, theme toggle, menu ⋮ |
| Button | `Button.tsx` | Primary/secondary/outline/danger + loading |
| Input | `Input.tsx` | Label, error, toggle password |
| AnimatedSlideUp | `AnimatedSlideUp.tsx` | Enter animation slide + fade |
| AnimatedFadeIn | `AnimatedFadeIn.tsx` | Fade in dengan delay |
| ScalePressable | `ScalePressable.tsx` | Press scale feedback |
| EmptyState | `EmptyState.tsx` | Icon + pesan + optional action |
| SectionTitle | `SectionTitle.tsx` | Judul section dengan subtitle |
| Loading | `Loading.tsx` | Fullscreen spinner + pesan |

### Pola Styling

```typescript
// constants/layout.ts
LAYOUT = { radius: 20, padding: 16, cardPadding: 16, headerRadius: 24 }

// constants/colors.ts
LIGHT_THEME.background = '#EFF6FF'   // Biru muda
LIGHT_THEME.primary    = '#2563EB'   // Biru utama
```

Semua screen menggunakan `theme` dari context agar dark mode konsisten.

---

## 12. Cara Menjalankan

```bash
# 1. Install dependency
npm install

# 2. Jalankan development server
npx expo start

# 3. Scan QR code dengan Expo Go (HP)

# Alternatif emulator
npm run android
npm run ios
```

### Login Demo

```
Username : 23050802
Password : 23050802
```

---

## 13. Dependency

| Package | Versi | Fungsi dalam App |
|---------|-------|------------------|
| expo | ~54 | Framework utama |
| expo-router | ~6 | Navigasi file-based |
| react-native-reanimated | ~4 | Animasi login, splash, slide |
| expo-linear-gradient | ~15 | Header & background gradient |
| @react-native-async-storage/async-storage | 2.2 | Penyimpanan lokal |
| expo-image-picker | ~17 | Upload foto profil |
| expo-print | ~15 | Generate PDF dari HTML |
| expo-sharing | ~14 | Share/download file |
| expo-notifications | ~0.29 | Pengingat jadwal |
| expo-document-picker | ~13 | Import backup JSON |
| expo-file-system | ~18 | Export backup JSON |
| react-native-webview | ~13 | Preview CV HTML |
| react-native-qrcode-svg | latest | QR code profil |
| axios | ^1.18 | HTTP client API recipe |

---

## Lampiran — Diagram Komponen Login

```
login.tsx
├── LinearGradient (background)
├── AnimatedLoginLogo (tap → buka form)
│   ├── Outer ring (rotate + pulse)
│   ├── Inner ring (counter-rotate)
│   └── Logo circle (Image APP_LOGO)
├── Title animasi (Reanimated)
└── Form card (muncul setelah tap)
    ├── Input username
    ├── Input password
    └── Button login
        └── authPasswordService.validateLogin()
            └── storageService.setLoggedIn()
                └── router.replace('/(tabs)')
```

---

## Lampiran — Diagram DataContext

```
DataProvider mount
    └── refresh()
            ├── dataStorage.getProfile()
            ├── dataStorage.getEducation()
            ├── dataStorage.getActivities()
            ├── dataStorage.getCv()
            ├── dataStorage.getPhotoUri()
            └── notificationService.syncIfEnabled()
    └── isReady = true → render children

Screen: useData()
    ├── profile, education, activities, cv, photoUri  (read)
    └── saveProfile(), saveEducation(), ...             (write)
```

---

*Dokumentasi ini dibuat untuk keperluan presentasi dan laporan praktikum.*  
*Muhamad Fajar Ilhami — NIM 23050802 — Universitas Yatsi Madani — 2026*
