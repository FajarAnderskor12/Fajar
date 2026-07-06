import Loading from '@/components/Loading';
import { activitiesData, ActivityItem } from '@/data/activities';
import { DEFAULT_CV, CvExtraData } from '@/data/cv';
import { educationData, EducationItem } from '@/data/education';
import { DEFAULT_PROFILE, ProfileData } from '@/data/profile';
import { dataStorage } from '@/services/dataStorage';
import { authPasswordService } from '@/services/authPassword';
import { notificationService } from '@/services/notifications';
import { BackupPayload } from '@/utils/dataBackup';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

type DataContextType = {
  profile: ProfileData;
  education: EducationItem[];
  activities: ActivityItem[];
  cv: CvExtraData;
  photoUri: string | null;
  isReady: boolean;
  saveProfile: (data: ProfileData) => Promise<void>;
  saveEducation: (data: EducationItem[]) => Promise<void>;
  saveActivities: (data: ActivityItem[]) => Promise<void>;
  saveCv: (data: CvExtraData) => Promise<void>;
  savePhotoUri: (uri: string | null) => Promise<void>;
  resetAllData: () => Promise<void>;
  refresh: () => Promise<void>;
  importData: (payload: BackupPayload) => Promise<void>;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [education, setEducation] = useState<EducationItem[]>(educationData);
  const [activities, setActivities] = useState<ActivityItem[]>(activitiesData);
  const [cv, setCv] = useState<CvExtraData>(DEFAULT_CV);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const refresh = useCallback(async () => {
    const [p, e, a, c, photo] = await Promise.all([
      dataStorage.getProfile(),
      dataStorage.getEducation(),
      dataStorage.getActivities(),
      dataStorage.getCv(),
      dataStorage.getPhotoUri(),
    ]);
    setProfile(p);
    setEducation(e);
    setActivities(a);
    setCv(c);
    setPhotoUri(photo);
    await notificationService.syncIfEnabled(a);
  }, []);

  useEffect(() => {
    refresh().finally(() => setIsReady(true));
  }, [refresh]);

  const saveProfile = useCallback(async (data: ProfileData) => {
    await dataStorage.saveProfile(data);
    setProfile(data);
  }, []);

  const saveEducation = useCallback(async (data: EducationItem[]) => {
    await dataStorage.saveEducation(data);
    setEducation(data);
  }, []);

  const saveActivities = useCallback(async (data: ActivityItem[]) => {
    await dataStorage.saveActivities(data);
    setActivities(data);
    await notificationService.syncIfEnabled(data);
  }, []);

  const saveCv = useCallback(async (data: CvExtraData) => {
    await dataStorage.saveCv(data);
    setCv(data);
  }, []);

  const savePhotoUri = useCallback(async (uri: string | null) => {
    await dataStorage.savePhotoUri(uri);
    setPhotoUri(uri);
  }, []);

  const resetAllData = useCallback(async () => {
    await dataStorage.resetAll();
    await authPasswordService.resetPassword();
    await refresh();
  }, [refresh]);

  const importData = useCallback(
    async (payload: BackupPayload) => {
      await dataStorage.saveProfile(payload.profile);
      await dataStorage.saveEducation(payload.education);
      await dataStorage.saveActivities(payload.activities);
      await dataStorage.saveCv(payload.cv);
      await dataStorage.savePhotoUri(payload.photoUri);
      await refresh();
      await notificationService.syncIfEnabled(payload.activities);
    },
    [refresh]
  );

  const value = useMemo(
    () => ({
      profile,
      education,
      activities,
      cv,
      photoUri,
      isReady,
      saveProfile,
      saveEducation,
      saveActivities,
      saveCv,
      savePhotoUri,
      resetAllData,
      refresh,
      importData,
    }),
    [
      profile,
      education,
      activities,
      cv,
      photoUri,
      isReady,
      saveProfile,
      saveEducation,
      saveActivities,
      saveCv,
      savePhotoUri,
      resetAllData,
      refresh,
      importData,
    ]
  );

  if (!isReady) {
    return <Loading message="Memuat data..." />;
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
