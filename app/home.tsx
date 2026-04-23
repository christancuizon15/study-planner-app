import {
  View,
  TextInput,
  Pressable,
  FlatList,
  Text,
  StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db, auth } from "@/firebase";
import { signOut, onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

type Task = {
  id: string;
  title: string;
  userId: string;
};

export default function Home() {
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        loadTasks(u.uid);
      } else {
        router.replace("/");
      }
    });

    return unsubscribe;
  }, []);

  const loadTasks = async (uid: string) => {
    const q = query(collection(db, "tasks"), where("userId", "==", uid));
    const snapshot = await getDocs(q);

    const list: Task[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Task, "id">),
    }));

    setTasks(list);
  };

  const addTask = async () => {
    if (!task || !user) return;

    await addDoc(collection(db, "tasks"), {
      title: task,
      userId: user.uid,
    });

    setTask("");
    loadTasks(user.uid);
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Your Study Day
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Keep tasks calm, bright, and energized.
        </ThemedText>
      </View>

      <View style={styles.card}>
        <TextInput
          placeholder="New Task"
          placeholderTextColor={Colors.light.placeholder}
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />

        <Pressable style={styles.primaryButton} onPress={addTask}>
          <Text style={styles.buttonText}>Add Task</Text>
        </Pressable>

        <View style={styles.taskList}>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.taskItem}>
                <Text style={styles.taskText}>{item.title}</Text>
              </View>
            )}
          />
        </View>
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    padding: 24,
  },
  header: {
    marginBottom: 22,
  },
  title: {
    color: Colors.light.primary,
    marginBottom: 8,
  },
  subtitle: {
    color: Colors.light.secondary,
  },
  card: {
    backgroundColor: Colors.light.card,
    borderRadius: 28,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.muted,
    marginBottom: 14,
    padding: 14,
    borderRadius: 16,
    color: Colors.light.text,
  },
  primaryButton: {
    backgroundColor: Colors.light.accent3,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: Colors.light.card,
    fontWeight: "700",
    fontSize: 16,
  },
  taskList: {
    marginTop: 4,
  },
  taskItem: {
    backgroundColor: Colors.light.muted,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  taskText: {
    color: Colors.light.text,
  },
  logoutButton: {
    marginTop: 18,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 18,
    backgroundColor: Colors.light.accent2,
  },
  logoutText: {
    color: Colors.light.card,
    fontWeight: "700",
  },
});

