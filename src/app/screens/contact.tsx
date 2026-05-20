import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function ContactScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Contact
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle">Nous sommes à votre écoute</ThemedText>
          <ThemedText style={styles.paragraph}>
            Pour toute question ou réservation, envoyez-nous un message ou appelez l'agence.
          </ThemedText>
          <ThemedText type="smallBold" style={styles.itemLabel}>
            Email
          </ThemedText>
          <ThemedText style={styles.paragraph}>contact@safari-voyage.com</ThemedText>
          <ThemedText type="smallBold" style={styles.itemLabel}>
            Téléphone
          </ThemedText>
          <ThemedText style={styles.paragraph}>+33 1 23 45 67 89</ThemedText>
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
    paddingBottom: BottomTabInset + Spacing.four,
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
