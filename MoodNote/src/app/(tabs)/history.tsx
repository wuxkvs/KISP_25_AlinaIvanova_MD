import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMood } from '../../../context/MoodContext';

export default function HistoryScreen() {
  const { entries, deleteEntry } = useMood();

  if (entries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>📝</Text>
        <Text style={styles.emptyText}>Записей пока нет</Text>
        <Text style={styles.emptySubtext}>
          Добавьте своё настроение на вкладке «Сегодня»
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.cardEmoji}>{item.emoji}</Text>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.label}</Text>
                <Text style={styles.cardDate}>
                  {item.date} • {item.time}
                </Text>
                {item.note ? <Text style={styles.cardNote}>{item.note}</Text> : null}
              </View>
            </View>
            <Pressable onPress={() => deleteEntry(item.id)} style={styles.deleteBtn}>
              <Ionicons name="trash-outline" size={22} color="#f87171" />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  emptySubtext: {
    color: '#9ca3af',
    fontSize: 14,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1e2229',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardEmoji: {
    fontSize: 34,
    marginRight: 14,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    color: '#ffd33d',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardDate: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 2,
  },
  cardNote: {
    color: '#fff',
    fontSize: 14,
    marginTop: 6,
  },
  deleteBtn: {
    padding: 8,
  },
});
