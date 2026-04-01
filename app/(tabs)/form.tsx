import { View, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function FormScreen() {
  const [texto, setTexto] = useState('');
  const [numero, setNumero] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Texto"
        value={texto}
        onChangeText={setTexto}
      />

      <TextInput
        style={styles.input}
        placeholder="546"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    backgroundColor: '#ddd',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
  },
});