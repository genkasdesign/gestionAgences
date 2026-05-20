import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function AproposScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          À propos
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle">Bienvenue sur Safari</ThemedText>
        <ThemedText style={styles.paragraph}>
          Cette application est un point de départ pour construire une solution de gestion des
          agences de voyages. Utilisez les onglets pour changer de page rapidement.
        </ThemedText>
        <ThemedText style={styles.paragraph}>
          Les écrans sont gérés par Expo Router avec des routes basées sur les fichiers du dossier{' '}
          <ThemedText type="code">src/app/screens</ThemedText>.
        </ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
    width: '100%',
    alignSelf: 'center',
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.three,
  },
  paragraph: {
    marginTop: Spacing.two,
    lineHeight: 22,
  },
});
