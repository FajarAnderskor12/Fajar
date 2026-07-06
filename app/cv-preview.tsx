import Button from '@/components/Button';
import Header from '@/components/Header';
import { useData } from '@/context/DataContext';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { downloadCvPdf } from '@/utils/downloadCvPdf';
import { buildCvHtml } from '@/utils/generateCvPdf';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function CvPreviewScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { profile, education, cv } = useData();
  const [downloading, setDownloading] = useState(false);

  const html = useMemo(
    () => buildCvHtml(profile, education, cv),
    [profile, education, cv]
  );

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadCvPdf(profile, education, cv);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header
        title="Preview CV"
        subtitle="Pratinjau sebelum download"
        showBack
      />

      <View style={styles.webWrap}>
        <WebView
          originWhitelist={['*']}
          source={{ html }}
          style={styles.webview}
          startInLoadingState
          renderLoading={() => (
            <ActivityIndicator
              size="large"
              color={theme.primary}
              style={styles.loader}
            />
          )}
        />
      </View>

      <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
        {downloading ? (
          <ActivityIndicator color={theme.primary} />
        ) : (
          <Button title="Download PDF" onPress={handleDownload} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  webWrap: { flex: 1, margin: LAYOUT.padding },
  webview: {
    flex: 1,
    borderRadius: LAYOUT.radius,
    overflow: 'hidden',
  },
  loader: { flex: 1 },
  footer: {
    padding: LAYOUT.padding,
    borderTopWidth: 1,
  },
});
