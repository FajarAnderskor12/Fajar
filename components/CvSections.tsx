import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import SectionTitle from '@/components/SectionTitle';
import { CvExtraData } from '@/data/cv';
import { ProfileData } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function ChipList({ items, color }: { items: string[]; color: string }) {
  return (
    <View style={styles.chips}>
      {items.map((item) => (
        <View key={item} style={[styles.chip, { backgroundColor: color + '18' }]}>
          <Text style={[styles.chipText, { color }]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

function CvBlock({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const { theme } = useTheme();
  return (
    <AnimatedSlideUp
      delay={delay}
      style={[
        styles.section,
        { backgroundColor: theme.card, shadowColor: theme.shadow },
      ]}
    >
      <SectionTitle title={title} />
      {children}
    </AnimatedSlideUp>
  );
}

type Props = {
  profile: ProfileData;
  cv: CvExtraData;
};

export default function CvSections({ profile, cv }: Props) {
  const { theme } = useTheme();

  return (
    <>
      <CvBlock title="Profil Singkat CV" delay={60}>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          {cv.profilSingkat}
        </Text>
      </CvBlock>

      <CvBlock title="Keahlian" delay={100}>
        <ChipList items={profile.keahlian} color={theme.primary} />
      </CvBlock>

      <CvBlock title="Soft Skill" delay={140}>
        <ChipList items={cv.softSkill} color={theme.success} />
      </CvBlock>

      <CvBlock title="Hard Skill" delay={180}>
        <ChipList items={cv.hardSkill} color={theme.secondary} />
      </CvBlock>

      <CvBlock title="Organisasi" delay={220}>
        {cv.organisasi.map((o) => (
          <View key={o.name} style={styles.row}>
            <Text style={[styles.rowTitle, { color: theme.text }]}>
              {o.name}
            </Text>
            <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
              {o.role} · {o.periode}
            </Text>
          </View>
        ))}
      </CvBlock>

      <CvBlock title="Pengalaman" delay={260}>
        {cv.pengalaman.map((p) => (
          <View key={p.title} style={styles.row}>
            <Text style={[styles.rowTitle, { color: theme.text }]}>
              {p.title}
            </Text>
            <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
              {p.company} · {p.periode}
            </Text>
            <Text style={[styles.body, { color: theme.textSecondary }]}>
              {p.desc}
            </Text>
          </View>
        ))}
      </CvBlock>

      <CvBlock title="Kontak" delay={300}>
        <View style={styles.contactRow}>
          <Ionicons name="mail-outline" size={18} color={theme.primary} />
          <Text style={[styles.contact, { color: theme.text }]}>{profile.email}</Text>
        </View>
        <View style={styles.contactRow}>
          <Ionicons name="call-outline" size={18} color={theme.primary} />
          <Text style={[styles.contact, { color: theme.text }]}>{profile.phone}</Text>
        </View>
        <View style={styles.contactRow}>
          <Ionicons name="location-outline" size={18} color={theme.primary} />
          <Text style={[styles.contact, { color: theme.text }]}>
            {profile.alamat}
          </Text>
        </View>
        <View style={styles.contactRow}>
          <Ionicons name="logo-linkedin" size={18} color={theme.primary} />
          <Text style={[styles.contact, { color: theme.text }]}>{cv.linkedin}</Text>
        </View>
      </CvBlock>
    </>
  );
}

const styles = StyleSheet.create({
  section: {
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: LAYOUT.margin,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  body: { fontSize: 14, lineHeight: 22 },
  row: { marginBottom: 12 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 13, marginTop: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  chipText: { fontSize: 13, fontWeight: '600' },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  contact: { flex: 1, fontSize: 14 },
});
