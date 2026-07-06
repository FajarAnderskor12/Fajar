export const VALID_NIM = '23050802';

export type ProfileData = {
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

export const DEFAULT_PROFILE: ProfileData = {
  nim: VALID_NIM,
  fullName: 'Muhamad Fajar Ilhami',
  programStudi: 'Teknik Informatika',
  fakultas: 'Fakultas Teknik dan Informatika',
  universitas: 'Universitas Yatsi Madani',
  tempatLahir: 'Jakarta',
  tanggalLahir: '08 Agustus 2005',
  jenisKelamin: 'Laki-laki',
  agama: 'Islam',
  alamat: 'Jl. Cut Mutia No. 45, Bekasi, Jawa Barat',
  phone: '081234567890',
  email: 'fajar.ilhami@student.uym.ac.id',
  hobi: ['Coding', 'Membaca', 'Futsal', 'Fotografi'],
  keahlian: ['React Native', 'JavaScript', 'TypeScript', 'UI/UX Design', 'Git'],
  bahasa: ['Indonesia (Native)', 'English (Intermediate)', 'Arab (Dasar)'],
  citaCita:
    'Menjadi Software Engineer yang berkontribusi di bidang teknologi pendidikan',
  motto: 'Consistent effort beats talent when talent does not work hard.',
};

/** @deprecated use DEFAULT_PROFILE */
export const profileData = {
  ...DEFAULT_PROFILE,
  photo: require('@/assets/images/profile.jpg'),
};

export type ProfileField = {
  label: string;
  value: string;
  icon: keyof typeof import('@expo/vector-icons').Ionicons.glyphMap;
};

export const getProfileFields = (data: ProfileData = DEFAULT_PROFILE): ProfileField[] => [
  { label: 'NIM', value: data.nim, icon: 'id-card-outline' },
  { label: 'Program Studi', value: data.programStudi, icon: 'book-outline' },
  { label: 'Fakultas', value: data.fakultas, icon: 'business-outline' },
  { label: 'Universitas', value: data.universitas, icon: 'school-outline' },
  { label: 'Tempat Lahir', value: data.tempatLahir, icon: 'location-outline' },
  { label: 'Tanggal Lahir', value: data.tanggalLahir, icon: 'calendar-outline' },
  { label: 'Jenis Kelamin', value: data.jenisKelamin, icon: 'person-outline' },
  { label: 'Agama', value: data.agama, icon: 'heart-outline' },
  { label: 'Alamat', value: data.alamat, icon: 'home-outline' },
  { label: 'Email', value: data.email, icon: 'mail-outline' },
  { label: 'Nomor HP', value: data.phone, icon: 'call-outline' },
  { label: 'Hobi', value: data.hobi.join(', '), icon: 'color-palette-outline' },
  { label: 'Keahlian', value: data.keahlian.join(', '), icon: 'code-slash-outline' },
  { label: 'Bahasa', value: data.bahasa.join(', '), icon: 'language-outline' },
  { label: 'Cita-cita', value: data.citaCita, icon: 'rocket-outline' },
  { label: 'Motto Hidup', value: data.motto, icon: 'chatbubble-ellipses-outline' },
];

export const APP_LOGO = require('@/assets/images/logo.png');
export const PROFILE_PHOTO = require('@/assets/images/profile.jpg');
