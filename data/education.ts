import { Ionicons } from '@expo/vector-icons';

export type EducationItem = {
  id: string;
  level: string;
  school: string;
  jurusan?: string;
  tahunMasuk: string;
  tahunLulus: string;
  prestasi?: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

export const educationData: EducationItem[] = [
  {
    id: '1',
    level: 'SD',
    school: 'SD Negeri Bekasi Jaya 03',
    tahunMasuk: '2012',
    tahunLulus: '2018',
    prestasi: 'Juara 2 Olimpiade Matematika Tingkat Kecamatan',
    icon: 'library-outline',
    color: '#F59E0B',
  },
  {
    id: '2',
    level: 'SMP',
    school: 'SMP Negeri 12 Bekasi',
    tahunMasuk: '2018',
    tahunLulus: '2021',
    prestasi: 'Anggota OSIS Bidang IT',
    icon: 'book-outline',
    color: '#10B981',
  },
  {
    id: '3',
    level: 'SMA/SMK',
    school: 'SMK Negeri 1 Bekasi',
    jurusan: 'Rekayasa Perangkat Lunak',
    tahunMasuk: '2021',
    tahunLulus: '2024',
    prestasi: 'Juara 1 Lomba Web Design Tingkat Kota',
    icon: 'school-outline',
    color: '#8B5CF6',
  },
  {
    id: '4',
    level: 'Universitas',
    school: 'Universitas Yatsi Madani',
    jurusan: 'Teknik Informatika',
    tahunMasuk: '2024',
    tahunLulus: 'Sekarang',
    prestasi: 'Aktif di Himpunan Mahasiswa Informatika',
    icon: 'business-outline',
    color: '#2563EB',
  },
];
