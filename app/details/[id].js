import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Alert, Button } from 'react-native';
import { UserContext } from '../UserContext';


export default function DetailsScreen({ user }) {
  const { deleteUser } = useContext(UserContext);
  const router = useRouter();

  const handleDelete = () => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
            deleteUser(user.id);
            router.push('/'); // kthehu në home pas delete
          } 
        },
      ]
    );
  };

  return <Button title="Delete User" onPress={handleDelete} />;
}
