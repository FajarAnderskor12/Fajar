export const PALETTE = {
  primary: '#2563EB',
  secondary: '#60A5FA',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
};

export const LIGHT_THEME = {
  mode: 'light' as const,
  primary: PALETTE.primary,
  secondary: PALETTE.secondary,
  success: PALETTE.success,
  danger: PALETTE.danger,
  warning: PALETTE.warning,
  background: '#EFF6FF',
  card: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
  border: '#BFDBFE',
  white: '#FFFFFF',
  gradient: [PALETTE.primary, PALETTE.secondary] as [string, string],
  tabBar: '#EFF6FF',
  inputBg: '#FFFFFF',
  shadow: '#2563EB',
  recipeBg: '#EFF6FF',
};

export const DARK_THEME = {
  mode: 'dark' as const,
  primary: '#3B82F6',
  secondary: '#60A5FA',
  success: PALETTE.success,
  danger: PALETTE.danger,
  warning: PALETTE.warning,
  background: '#0F172A',
  card: '#1E293B',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#334155',
  white: '#FFFFFF',
  gradient: ['#1E3A8A', '#2563EB'] as [string, string],
  tabBar: '#1E293B',
  inputBg: '#334155',
  shadow: '#000000',
  recipeBg: '#0F172A',
};

export type Theme = typeof LIGHT_THEME | typeof DARK_THEME;
