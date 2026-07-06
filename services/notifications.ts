import { ActivityItem } from '@/data/activities';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const NOTIF_ENABLED_KEY = '@profil_mahasiswa_notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

function parseTimeMinutes(time: string): number {
  const [h, m] = time.split('.').map(Number);
  return h * 60 + (m || 0);
}

async function ensureAndroidChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('jadwal', {
      name: 'Pengingat Jadwal',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
    });
  }
}

export const notificationService = {
  async isEnabled(): Promise<boolean> {
    const value = await AsyncStorage.getItem(NOTIF_ENABLED_KEY);
    return value === 'true';
  },

  async setEnabled(enabled: boolean): Promise<void> {
    await AsyncStorage.setItem(NOTIF_ENABLED_KEY, enabled ? 'true' : 'false');
    if (!enabled) {
      await Notifications.cancelAllScheduledNotificationsAsync();
    }
  },

  async requestPermissions(): Promise<boolean> {
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === 'granted') return true;

    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  },

  async scheduleActivityReminders(activities: ActivityItem[]): Promise<number> {
    await ensureAndroidChannel();
    await Notifications.cancelAllScheduledNotificationsAsync();

    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    let scheduled = 0;

    const sorted = [...activities].sort(
      (a, b) => parseTimeMinutes(a.time) - parseTimeMinutes(b.time)
    );

    for (const activity of sorted) {
      const activityMinutes = parseTimeMinutes(activity.time);
      if (activityMinutes <= nowMinutes) continue;

      const triggerDate = new Date();
      triggerDate.setHours(
        Math.floor(activityMinutes / 60),
        activityMinutes % 60,
        0,
        0
      );

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '⏰ Pengingat Jadwal',
          body: `${activity.time} — ${activity.description}`,
          data: { activityId: activity.id },
          ...(Platform.OS === 'android' ? { channelId: 'jadwal' } : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: triggerDate,
        },
      });
      scheduled += 1;
    }

    return scheduled;
  },

  async syncIfEnabled(activities: ActivityItem[]): Promise<number> {
    const enabled = await this.isEnabled();
    if (!enabled) return 0;

    const granted = await this.requestPermissions();
    if (!granted) {
      await this.setEnabled(false);
      return 0;
    }

    return this.scheduleActivityReminders(activities);
  },
};
