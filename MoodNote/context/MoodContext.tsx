import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type MoodEntry = {
  id: string;
  emoji: string;
  label: string;
  note: string;
  date: string;
  time: string;
};

type MoodContextType = {
  entries: MoodEntry[];
  addEntry: (emoji: string, label: string, note: string) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  clearAllEntries: () => Promise<void>;
};

const STORAGE_KEY = '@moodnote_entries';

const MoodContext = createContext<MoodContextType>({
  entries: [],
  addEntry: async () => {},
  deleteEntry: async () => {},
  clearAllEntries: async () => {},
});

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setEntries(JSON.parse(saved));
      }
    } catch (e) {
      console.log('Ошибка загрузки записей:', e);
    }
  };

  const saveToStorage = async (newEntries: MoodEntry[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
    } catch (e) {
      console.log('Ошибка сохранения записей:', e);
    }
  };

  const addEntry = async (emoji: string, label: string, note: string) => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      emoji,
      label,
      note: note.trim(),
      date: `${day}_${month}_${year}`,
      time: `${hours}:${minutes}`,
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    await saveToStorage(updated);
  };

  const deleteEntry = async (id: string) => {
    const updated = entries.filter((item) => item.id !== id);
    setEntries(updated);
    await saveToStorage(updated);
  };

  const clearAllEntries = async () => {
    setEntries([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <MoodContext.Provider value={{ entries, addEntry, deleteEntry, clearAllEntries }}>
      {children}
    </MoodContext.Provider>
  );
}

export const useMood = () => useContext(MoodContext);
