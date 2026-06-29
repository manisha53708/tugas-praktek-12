import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Key untuk AsyncStorage
const STORAGE_KEY = '@todo_app_tasks';
const THEME_KEY = '@todo_app_theme';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true); // Default tema gelap estetik
  const [editingTaskId, setEditingTaskId] = useState(null);

  // 1. READ: Muat data dan tema saat aplikasi pertama kali dibuka
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      const savedTheme = await AsyncStorage.getItem(THEME_KEY);
      
      if (savedTasks !== null) {
        setTasks(JSON.parse(savedTasks));
      }
      if (savedTheme !== null) {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal memuat data dari penyimpanan.');
    }
  };

  // SINKRONISASI: Simpan setiap kali data tasks berubah
  const saveTasks = async (newTasks) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan data.');
    }
  };

  // TOGGLE TEMA: Simpan preferensi tema ke AsyncStorage
  const toggleTheme = async () => {
    try {
      const nextTheme = !isDarkMode;
      setIsDarkMode(nextTheme);
      await AsyncStorage.setItem(THEME_KEY, JSON.stringify(nextTheme));
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan pengaturan tema.');
    }
  };

  // 2. CREATE & UPDATE Logika
  const handleAddTask = () => {
    if (input.trim() === '') {
      Alert.alert('Peringatan', 'Teks tugas tidak boleh kosong!');
      return;
    }

    if (editingTaskId) {
      // Logika Update / Edit teks
      const updatedTasks = tasks.map((task) =>
        task.id === editingTaskId ? { ...task, text: input.trim() } : task
      );
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      setEditingTaskId(null);
    } else {
      // Logika Create Baru (+ Timestamp Level 3)
      const newTask = {
        id: Date.now().toString(),
        text: input.trim(),
        completed: false,
        createdAt: new Date().toLocaleDateString('id-ID', {
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      const newTasks = [newTask, ...tasks];
      setTasks(newTasks);
      saveTasks(newTasks);
    }
    setInput('');
  };

  // 3. TOGGLE STATUS (Level 2: Selesai / Dicoret)
  const toggleCompleteTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  // 4. PREPARE EDIT
  const handleEditTask = (task) => {
    setInput(task.text);
    setEditingTaskId(task.id);
  };

  // 5. DELETE dengan Konfirmasi (Level 2)
  const handleDeleteTask = (id) => {
    Alert.alert(
      'Konfirmasi Hapus',
      'Apakah kamu yakin ingin menghapus tugas ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            const filteredTasks = tasks.filter((task) => task.id !== id);
            setTasks(filteredTasks);
            saveTasks(filteredTasks);
          }
        }
      ]
    );
  };

  // Mewarnai UI berdasarkan state tema aktif
  const theme = isDarkMode ? darkTheme : lightTheme;

  // Hitung Statistik Instan
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        {/* HEADER - Sudah diperbaiki menjadi View */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: theme.text }]}>TaskSpace</Text>
            <Text style={styles.headerSubtitle}>Kelola tugas harianmu</Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeButton, { backgroundColor: theme.cardBg }]}>
            <Text style={{ fontSize: 18 }}>{isDarkMode ? '🌙' : '☀️'}</Text>
          </TouchableOpacity>
        </View>

        {/* STATS BOARD */}
        <View style={[styles.statsContainer, { backgroundColor: theme.cardBg }]}>
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: theme.primary }]}>{totalTasks}</Text>
            <Text style={[styles.statLabel, { color: theme.subText }]}>Total Tugas</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: '#10B981' }]}>{completedTasks}</Text>
            <Text style={[styles.statLabel, { color: theme.subText }]}>Selesai</Text>
          </View>
        </View>

        {/* INPUT FORM */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { backgroundColor: theme.cardBg, color: theme.text, borderColor: theme.border }]}
            placeholder={editingTaskId ? "Perbarui tugas..." : "Tambah tugas baru..."}
            placeholderTextColor={isDarkMode ? '#6B7280' : '#9CA3AF'}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: editingTaskId ? '#F59E0B' : theme.primary }]}
            onPress={handleAddTask}
          >
            <Text style={styles.addButtonText}>{editingTaskId ? 'Simpan' : 'Tambah'}</Text>
          </TouchableOpacity>
        </View>

        {/* LIST TUGAS */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🚀</Text>
              <Text style={[styles.emptyText, { color: theme.text }]}>Belum ada tugas hari ini.</Text>
              <Text style={[styles.emptySubtext, { color: theme.subText }]}>Tulis rencana hebatmu di atas!</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.taskCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <TouchableOpacity
                style={styles.taskTextContainer}
                onPress={() => toggleCompleteTask(item.id)}
              >
                <View style={[styles.checkbox, { borderColor: item.completed ? '#10B981' : theme.subText, backgroundColor: item.completed ? '#10B981' : 'transparent' }]}>
                  {item.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[
                    styles.taskText,
                    { color: theme.text },
                    item.completed && [styles.completedText, { color: theme.subText }]
                  ]}>
                    {item.text}
                  </Text>
                  <Text style={styles.timestamp}>{item.createdAt}</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.actionButtons}>
                {!item.completed && (
                  <TouchableOpacity onPress={() => handleEditTask(item)} style={styles.actionButton}>
                    <Text style={{ color: '#F59E0B', fontWeight: '600' }}>Edit</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => handleDeleteTask(item.id)} style={styles.actionButton}>
                  <Text style={{ color: '#EF4444', fontWeight: '600' }}>Hapus</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const darkTheme = {
  bg: '#0F172A',
  cardBg: '#1E293B',
  text: '#F8FAFC',
  subText: '#94A3B8',
  primary: '#6366F1',
  border: '#334155',
};

const lightTheme = {
  bg: '#F8FAFC',
  cardBg: '#FFFFFF',
  text: '#0F172A',
  subText: '#64748B',
  primary: '#4F46E5',
  border: '#E2E8F0',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 2,
  },
  themeButton: {
    padding: 10,
    borderRadius: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  addButton: {
    marginLeft: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
  },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
  },
  taskTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  taskText: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  timestamp: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 13,
    marginTop: 4,
  },
});