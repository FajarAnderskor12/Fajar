export type OrgItem = {
  name: string;
  role: string;
  periode: string;
};

export type ExpItem = {
  title: string;
  company: string;
  periode: string;
  desc: string;
};

export type CvExtraData = {
  profilSingkat: string;
  softSkill: string[];
  hardSkill: string[];
  organisasi: OrgItem[];
  pengalaman: ExpItem[];
  linkedin: string;
};

export const DEFAULT_CV: CvExtraData = {
  profilSingkat:
    'Muhamad Fajar Ilhami adalah mahasiswa Teknik Informatika di Universitas Yatsi Madani. Memiliki minat kuat dalam pengembangan mobile app dan UI/UX. Berpengalaman mengerjakan proyek React Native dan kolaborasi tim.',
  softSkill: [
    'Komunikasi',
    'Kerja Tim',
    'Problem Solving',
    'Manajemen Waktu',
    'Adaptabilitas',
    'Kepemimpinan',
  ],
  hardSkill: [
    'React Native',
    'JavaScript / TypeScript',
    'Git & GitHub',
    'Figma',
    'REST API',
    'Expo',
  ],
  organisasi: [
    {
      name: 'Himpunan Mahasiswa Informatika UYM',
      role: 'Anggota Divisi IT',
      periode: '2024 — Sekarang',
    },
    {
      name: 'UKM Futsal UYM',
      role: 'Anggota',
      periode: '2024 — Sekarang',
    },
  ],
  pengalaman: [
    {
      title: 'Freelance Mobile Developer',
      company: 'Proyek Mandiri',
      periode: '2025 — Sekarang',
      desc: 'Mengembangkan aplikasi mobile sederhana menggunakan React Native & Expo.',
    },
    {
      title: 'Magang IT',
      company: 'Startup Lokal Bekasi',
      periode: 'Juni — Agustus 2024',
      desc: 'Membantu pengembangan website dan maintenance sistem internal.',
    },
  ],
  linkedin: 'linkedin.com/in/muhamadfajarilhami',
};
