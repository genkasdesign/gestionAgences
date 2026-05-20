import { Href, Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const navItems: { href: Href & string; label: string }[] = [
  { href: '/screens/accueil', label: 'Accueil' },
  { href: '/screens/parametre', label: 'Paramètres' },
  { href: '/screens/apropos', label: 'À propos' },
];

export function ScreenNav() {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.navContainer}>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href as unknown as Href} asChild>
          <Pressable
            style={({ pressed }) => [
              styles.link,
              {
                backgroundColor: theme.background,
                borderColor: theme.backgroundSelected,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <ThemedText type="smallBold" style={styles.linkLabel}>
              {item.label}
            </ThemedText>
          </Pressable>
        </Link>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    padding: Spacing.two,
    borderRadius: Spacing.four,
    borderWidth: 1,
    marginBottom: Spacing.four,
    justifyContent: 'center',
  },
  link: {
    minWidth: 110,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    alignItems: 'center',
  },
  linkLabel: {
    fontWeight: '600',
    textAlign: 'center',
  },
});
