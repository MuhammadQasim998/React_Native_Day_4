import React from 'react';
import {
    Image,
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../../../assets/images/icon.png')}
          style={styles.logo}
        />
        <Text style={styles.appName}>Multi-Screen Notes</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <Text style={styles.description}>
            Multi-Screen Notes is a powerful note-taking app designed to help you
            organize your thoughts, ideas, and important information. With features
            like categories, favorites, and search, you can easily manage and find
            your notes.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.card}>
          <Text style={styles.featureText}>
            • Create and edit notes{'\n'}
            • Organize with categories{'\n'}
            • Mark favorites for quick access{'\n'}
            • Search through all notes{'\n'}
            • Dark mode support{'\n'}
            • Secure authentication
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Links</Text>
        <View style={styles.card}>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://github.com/yourusername/multi-screen-notes')}
          >
            <Text style={styles.link}>GitHub Repository</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://yourusername.github.io/privacy-policy')}
          >
            <Text style={styles.link}>Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://yourusername.github.io/terms')}
          >
            <Text style={styles.link}>Terms of Service</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.copyright}>
        © 2024 Multi-Screen Notes. All rights reserved.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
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
