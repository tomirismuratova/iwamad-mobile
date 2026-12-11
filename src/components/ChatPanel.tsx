
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';

import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { useAuth } from '../context/AuthContext';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({
  eventId,
  eventTitle,
}: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const [text, setText] = useState('');

  async function handleSend() {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    await sendMessage(eventId, trimmedText);
    setText('');
  }

  const sortedMessages = [...messages].reverse();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            style={[
              styles.sendButton,
              !text.trim() && styles.disabledButton,
            ]}
            disabled={!text.trim()}
            onPress={handleSend}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          style={styles.sendButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.sendButtonText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && (
        <Text>Connecting</Text>
      )}

      {status === 'error' && (
        <Text>Chat unavailable</Text>
      )}

      {status === 'live' && messages.length === 0 && (
        <Text>No messages yet</Text>
      )}

      {sortedMessages.map((message) => (
        <Text key={message.id} style={styles.message}>
          {message.author}: {message.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 24,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  sendButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 8,
    marginBottom: 16,
  },
  disabledButton: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 16,
    marginBottom: 8,
  },
});
