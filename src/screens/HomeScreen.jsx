import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/api';
import {
  addLocalMessage,
  addAiMessage,
  chatPending,
  chatSuccess,
  chatFailure,
  clearMessages,
} from '../store/chatSlice';
import { logout } from '../store/authSlice';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const messages = useSelector((s) => s.chat.messages);
  const status = useSelector((s) => s.chat.status);
  const error = useSelector((s) => s.chat.error);
  const [text, setText] = useState('');

  const handleSend = async () => {
    if (!text.trim()) return;
    const local = { id: Date.now().toString(), text, from: 'user' };
    dispatch(addLocalMessage(local));
    setText('');
    dispatch(chatPending());

    try {
      const res = await api.post('/chat', { message: local.text });
      const reply = res.data?.reply || res.data?.message || 'Response received';
      const aiMessage = { id: Date.now().toString() + '_ai', text: reply, from: 'ai' };
      dispatch(addAiMessage(aiMessage));
      dispatch(chatSuccess());
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Send failed';
      dispatch(chatFailure(message));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>AI Chat</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.from === 'user' ? styles.user : styles.ai]}>
            <Text style={styles.msgText}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 12 }}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Type a message"
        />
        <TouchableOpacity onPress={handleSend} style={{backgroundColor:'#002a57', borderRadius:10, padding:12}} disabled={status === 'loading'}>
          <Text style={{ color: status === 'loading' ? '#ccc' : '#007AFF', fontSize: 16 }}>
            {status === 'loading' ? '...' : 'Send'}
          </Text>
        </TouchableOpacity>
        {/* <Button title={status === 'loading' ? '...' : 'Send'} onPress={handleSend} disabled={status === 'loading'} /> */}
      </View>

      <View style={{ marginTop: 8 }}>
        <Button title="Clear" color="#FF3B30" onPress={() => dispatch(clearMessages())} />
        <Button title="Logout" color="#007AFF" onPress={() => dispatch(logout())} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', padding: 12, backgroundColor: '#007AFF', color: '#fff' },
  inputRow: { flexDirection: 'row', padding: 8, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginRight: 8 },
  bubble: { padding: 10, borderRadius: 8, marginBottom: 8, maxWidth: '80%' },
  user: { backgroundColor: '#DCF8C6', alignSelf: 'flex-end' },
  ai: { backgroundColor: '#F1F0F0', alignSelf: 'flex-start' },
  msgText: { fontSize: 16 },
  error: { color: 'red', textAlign: 'center', marginBottom: 8 },
});
