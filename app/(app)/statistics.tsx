import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '../../src/components/ThemedText';
import { ThemedView } from '../../src/components/ThemedView';
import { useNotes } from '../../src/hooks/NotesContext';

export default function StatisticsScreen() {
  const { notes = [] } = useNotes() || {};

  const stats = React.useMemo(() => {
    const validNotes = Array.isArray(notes) ? notes : [];
    
    return {
      totalNotes: validNotes.length,
      totalFavorites: validNotes.filter((note) => note?.isFavorite).length,
      totalCategories: new Set(validNotes.map((note) => note?.category).filter(Boolean)).size,
      averageLength: validNotes.length ? Math.round(
        validNotes.reduce((acc, note) => acc + (note?.content?.length || 0), 0) / validNotes.length
      ) : 0,
      recentlyUpdated: validNotes.filter((note) => {
        if (!note?.updatedAt) return false;
        try {
          const updatedDate = new Date(note.updatedAt);
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
          return !isNaN(updatedDate.getTime()) && updatedDate >= oneWeekAgo;
        } catch (error) {
          return false;
        }
      }).length,
    };
  }, [notes]);

  const StatCard = ({ title, value }: { title: string; value: number }) => (
    <View style={styles.card}>
      <ThemedText style={styles.cardValue}>{value}</ThemedText>
      <ThemedText style={styles.cardTitle}>{title}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.grid}>
        <StatCard title="Total Notes" value={stats.totalNotes} />
        <StatCard title="Favorites" value={stats.totalFavorites} />
        <StatCard title="Categories" value={stats.totalCategories} />
        <StatCard
          title="Avg. Note Length"
          value={stats.averageLength}
        />
        <StatCard
          title="Updated This Week"
          value={stats.recentlyUpdated}
        />
      </View>

      <View style={styles.infoSection}>
        <ThemedText style={styles.infoTitle}>Tips</ThemedText>
        <View style={styles.infoCard}>
          <ThemedText style={styles.infoText}>
            • Organize your notes by adding categories{'\n'}
            • Star important notes to find them quickly{'\n'}
            • Use the search function to find specific notes{'\n'}
            • Regular updates help keep your notes relevant
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.6,
  },
  infoSection: {
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
