import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useMood } from '../../../context/MoodContext';

const MOODS = [
  { emoji: '😄', label: 'Отлично' },
  { emoji: '🙂', label: 'Хорошо' },
  { emoji: '😐', label: 'Нормально' },
  { emoji: '😔', label: 'Грустно' },
  { emoji: '😴', label: 'Устал' },
];

export default function TodayScreen() {
  const [selectedMood, setSelectedMood] = useState(MOODS[0]);
  const [note, setNote] = useState('');
  const [savedMessage, setSavedMessage] = useState(false);
  const { addEntry } = useMood();

  const handleSave = async () => {
    await addEntry(selectedMood.emoji, selectedMood.label, note);
    setNote('');
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>Как вы себя чувствуете сегодня?</Text>

      <View style={styles.moodRow}>
        {MOODS.map((item) => {
          const isSelected = selectedMood.label === item.label;
          return (
            <Pressable
              key={item.label}
              onPress={() => setSelectedMood(item)}
              style={[styles.moodCard, isSelected && styles.moodCardSelected]}
            >
              <Text style={styles.emoji}>{item.emoji}</Text>
              <Text style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.inputHeader}>Короткая заметка о дне:</Text>
      <TextInput
        style={styles.input}
        placeholder="Напишите пару слов (необязательно)..."
        placeholderTextColor="#8892a0"
        value={note}
        onChangeText={setNote}
        multiline
      />

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Сохранить запись</Text>
      </Pressable>

      {savedMessage && (
        <Text style={styles.successText}>Запись сохранена во вкладку «История»!</Text>
      )}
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
  question: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  moodCard: {
    alignItems: 'center',
    backgroundColor: '#1e2229',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'transparent',
    width: '18.5%',
  },
  moodCardSelected: {
    borderColor: '#ffd33d',
    backgroundColor: '#2f3540',
  },
  emoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  moodLabel: {
    color: '#b0b8c4',
    fontSize: 11,
  },
  moodLabelSelected: {
    color: '#ffd33d',
    fontWeight: 'bold',
  },
  inputHeader: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1e2229',
    color: '#fff',
    borderRadius: 12,
    padding: 14,
    minHeight: 90,
    textAlignVertical: 'top',
    fontSize: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#363d49',
  },
  saveButton: {
    backgroundColor: '#ffd33d',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#1e2229',
    fontSize: 16,
    fontWeight: 'bold',
  },
  successText: {
    color: '#4ade80',
    textAlign: 'center',
    marginTop: 14,
    fontSize: 14,
    fontWeight: '600',
  },
});
