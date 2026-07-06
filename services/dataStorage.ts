import AsyncStorage from '@react-native-async-storage/async-storage';
import { activitiesData, ActivityItem } from '@/data/activities';
import { DEFAULT_CV, CvExtraData } from '@/data/cv';
import { educationData, EducationItem } from '@/data/education';
import { DEFAULT_PROFILE, ProfileData } from '@/data/profile';

const KEYS = {
  profile: '@profil_mahasiswa_profile',
  education: '@profil_mahasiswa_education',
  activities: '@profil_mahasiswa_activities',
  cv: '@profil_mahasiswa_cv',
  photo: '@profil_mahasiswa_photo',
};

async function loadJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function saveJson<T>(key: string, data: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(data));
}

export const dataStorage = {
  getProfile: () => loadJson<ProfileData>(KEYS.profile, DEFAULT_PROFILE),
  saveProfile: (data: ProfileData) => saveJson(KEYS.profile, data),

  getEducation: () =>
    loadJson<EducationItem[]>(KEYS.education, educationData),
  saveEducation: (data: EducationItem[]) => saveJson(KEYS.education, data),

  getActivities: () =>
    loadJson<ActivityItem[]>(KEYS.activities, activitiesData),
  saveActivities: (data: ActivityItem[]) => saveJson(KEYS.activities, data),

  getCv: () => loadJson<CvExtraData>(KEYS.cv, DEFAULT_CV),
  saveCv: (data: CvExtraData) => saveJson(KEYS.cv, data),

  getPhotoUri: () => AsyncStorage.getItem(KEYS.photo),
  savePhotoUri: (uri: string | null) =>
    uri ? AsyncStorage.setItem(KEYS.photo, uri) : AsyncStorage.removeItem(KEYS.photo),

  resetAll: async () => {
    await AsyncStorage.multiRemove([
      KEYS.profile,
      KEYS.education,
      KEYS.activities,
      KEYS.cv,
      KEYS.photo,
    ]);
  },
};
