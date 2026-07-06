import { Ionicons } from '@expo/vector-icons';

export type ActivityItem = {
  id: string;
  time: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  category: string;
};

export const activitiesData: ActivityItem[] = [
  { id: '1', time: '05.00', description: 'Bangun', icon: 'sunny-outline', color: '#F59E0B', category: 'Pagi' },
  { id: '2', time: '05.15', description: 'Sholat', icon: 'moon-outline', color: '#6366F1', category: 'Ibadah' },
  { id: '3', time: '06.00', description: 'Sarapan', icon: 'restaurant-outline', color: '#EF4444', category: 'Pagi' },
  { id: '4', time: '07.00', description: 'Berangkat Kuliah', icon: 'bus-outline', color: '#2563EB', category: 'Kuliah' },
  { id: '5', time: '08.00', description: 'Perkuliahan', icon: 'book-outline', color: '#8B5CF6', category: 'Kuliah' },
  { id: '6', time: '12.00', description: 'Istirahat', icon: 'cafe-outline', color: '#10B981', category: 'Istirahat' },
  { id: '7', time: '13.00', description: 'Praktikum', icon: 'laptop-outline', color: '#8B5CF6', category: 'Kuliah' },
  { id: '8', time: '16.00', description: 'Pulang', icon: 'home-outline', color: '#2563EB', category: 'Personal' },
  { id: '9', time: '19.00', description: 'Belajar', icon: 'reader-outline', color: '#F97316', category: 'Belajar' },
  { id: '10', time: '21.00', description: 'Mengerjakan Tugas', icon: 'create-outline', color: '#EC4899', category: 'Belajar' },
  { id: '11', time: '22.00', description: 'Tidur', icon: 'bed-outline', color: '#64748B', category: 'Malam' },
];
