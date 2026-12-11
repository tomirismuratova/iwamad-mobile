
import { useState } from 'react';
import { Text, View, Pressable, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';

const broken: number = 'text';
export default function HomeScreen() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>

      <Text style={styles.name}>Tomiris Muratova</Text>

      <Text style={styles.likes}>Likes: {likes}</Text>

      <Pressable
        onPress={() => setLikes(likes + 1)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <Link href="/events" asChild>
        <Pressable style={styles.eventsButton}>
          <Text style={styles.buttonText}>Events</Text>
        </Pressable>
      </Link>

      <Pressable
        onPress={() => router.push('/account')}
        style={styles.accountButton}
      >
        <Text style={styles.buttonText}>Account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    marginTop: 10,
  },
  likes: {
    fontSize: 22,
    marginTop: 20,
  },
  button: {
    minHeight: 44,
    minWidth: 100,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 15,
    paddingHorizontal: 20,
  },
  eventsButton: {
    minHeight: 44,
    minWidth: 100,
    backgroundColor: '#28A745',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 15,
    paddingHorizontal: 20,
  },
  accountButton: {
    minHeight: 44,
    minWidth: 100,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 15,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
