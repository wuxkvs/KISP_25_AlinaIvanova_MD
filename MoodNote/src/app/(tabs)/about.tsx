import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useMood } from '../../../context/MoodContext';

export default function AboutScreen() {
  const { entries, clearAllEntries } = useMood();

  // Подсчёт самого частого настроения
  const getMostFrequentMood = () => {
    if (entries.length === 0) return 'Нет данных';
    const counts: Record<string, number> = {};
    let topMood = `${entries[0].emoji} ${entries[0].label}`;
    let maxCount = 0;

    entries.forEach((item) => {
      const key = `${item.emoji} ${item.label}`;
      counts[key] = (counts[key] || 0) + 1;
      if (counts[key] > maxCount) {
        maxCount = counts[key];
        topMood = key;
      }
    });

    return `${topMood} (${maxCount} раз)`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.boxTitle}>Статистика дневника</Text>
        <Text style={styles.statRow}>Всего записей: {entries.length}</Text>
        <Text style={styles.statRow}>Частое настроение: {getMostFrequentMood()}</Text>

        {entries.length > 0 && (
          <Pressable style={styles.clearButton} onPress={clearAllEntries}>
            <Text style={styles.clearButtonText}>Очистить всю историю</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>О приложении MoodNote</Text>
        <Text style={styles.aboutText}>
          Версия: 1.0.0{'\n'}
          Мобильный и веб-дневник для ежедневного отслеживания эмоционального состояния и личных заметок.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    padding: 20,
    justifyContent: 'center',
  },
  box: {
    backgroundColor: '#1e2229',
    borderRadius: 16,
    padding: 20,
    marginBottom: 18,
  },
  boxTitle: {
    color: '#ffd33d',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statRow: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 8,
  },
  clearButton: {
    marginTop: 12,
    backgroundColor: '#3f2226',
    borderWidth: 1,
    borderColor: '#f87171',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#f87171',
    fontWeight: '600',
  },
  aboutText: {
    color: '#d1d5db',
    fontSize: 14,
    lineHeight: 21,
  },
});
