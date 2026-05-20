import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function ParametreScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Paramètres
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle">Réglages de l'application</ThemedText>
          <ThemedText style={styles.paragraph}>
          Ici, vous pourrez bientôt ajouter des options pour gérer votre profil, les notifications et
          les préférences d'affichage.
        </ThemedText>
        <ThemedText type="smallBold" style={styles.itemLabel}>
          Astuce
        </ThemedText>
        <ThemedText style={styles.paragraph}>
          Changez d’onglet pour voir rapidement d’autres pages de l’application.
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
  itemLabel: {
    marginTop: Spacing.three,
  },
});
