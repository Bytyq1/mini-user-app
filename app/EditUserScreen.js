import { useRouter, useSearchParams } from 'expo-router';
import { useContext, useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';
import { UserContext } from './UserContext';

export default function EditUserScreen() {
  const router = useRouter();
  const { id } = useSearchParams();
  const { users, editUser } = useContext(UserContext);
  const user = users.find(u => u.id.toString() === id);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  useEffect(() => {
    if (!user) router.push('/');
  }, [user]);

  const handleSubmit = () => {
    if (!name || !email) {
      Alert.alert('Error', 'Name and Email are required');
      return;
    }
    editUser(user.id, { name, email });
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <Button title="Save Changes" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  input: { padding: 10, borderWidth: 1, borderColor: '#ccc', marginBottom: 10, borderRadius: 5 },
});
