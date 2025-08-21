import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ExternalLink } from '../../src/components/ExternalLink';
import { ThemedText } from '../../src/components/ThemedText';
import { ThemedView } from '../../src/components/ThemedView';

export default function AboutScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.logo}
        />
        <ThemedText style={styles.appName}>Multi-Screen Notes</ThemedText>
        <ThemedText style={styles.version}>Version 1.0.0</ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>About</ThemedText>
        <View style={styles.card}>
          <ThemedText style={styles.description}>
            Multi-Screen Notes is a powerful note-taking app designed to help you
            organize your thoughts, ideas, and important information. With features
            like categories, favorites, and search, you can easily manage and find
            your notes.
          </ThemedText>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Features</ThemedText>
        <View style={styles.card}>
          <ThemedText style={styles.featureText}>
            • Create and edit notes{'\n'}
            • Organize with categories{'\n'}
            • Mark favorites for quick access{'\n'}
            • Search through all notes{'\n'}
            • Dark mode support{'\n'}
            • Secure authentication
          </ThemedText>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Links</ThemedText>
        <View style={styles.card}>
          <ExternalLink
            style={styles.link}
            href="https://github.com/yourusername/multi-screen-notes"
          >
            GitHub Repository
          </ExternalLink>
          <ExternalLink
            style={styles.link}
            href="https://yourusername.github.io/privacy-policy"
          >
            Privacy Policy
          </ExternalLink>
          <ExternalLink
            style={styles.link}
            href="https://yourusername.github.io/terms"
          >
            Terms of Service
          </ExternalLink>
        </View>
      </View>

      <ThemedText style={styles.copyright}>
        © 2024 Multi-Screen Notes. All rights reserved.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 16,
    borderRadius: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  version: {
    fontSize: 16,
    opacity: 0.6,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  featureText: {
    fontSize: 16,
    lineHeight: 28,
  },
  link: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 12,
  },
  copyright: {
    textAlign: 'center',
    fontSize: 14,
    opacity: 0.6,
    marginTop: 'auto',
    paddingBottom: 16,
  },
});
