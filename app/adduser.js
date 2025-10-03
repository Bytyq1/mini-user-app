import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import { UserContext } from './UserContext';

export default function AddUserScreen() {
  const { addUser, users } = useContext(UserContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleSubmit = () => {
  if (!name || !email) return alert('Name and Email are required');
  addUser({ id: users.length + 1, name, email, company: { name: '' } });
  router.push('/');
};


  return (
    <View style={styles.container}>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <Button title="Add User" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  input: { padding: 10, borderWidth: 1, borderColor: '#ccc', marginBottom: 10, borderRadius: 5 },
});
