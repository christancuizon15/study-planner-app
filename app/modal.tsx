import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Take a quick break
      </ThemedText>
      <ThemedText type="default" style={styles.description}>
        Return to your planner with a gentle splash of color and calm space.
      </ThemedText>
      <Link href="/" dismissTo style={styles.button}>
        <ThemedText type="default" style={styles.buttonText}>
          Go to home screen
        </ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: Colors.light.background,
  },
  title: {
    color: Colors.light.primary,
    marginBottom: 12,
  },
  description: {
    color: Colors.light.secondary,
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.light.accent,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.light.card,
    fontWeight: '700',
  },
});
