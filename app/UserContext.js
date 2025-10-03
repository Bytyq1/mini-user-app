import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useEffect, useState } from 'react';

// Krijo UserContext
export const UserContext = createContext();

// Provider me AsyncStorage
export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Merr user-at nga storage kur komponenti mount
    const loadUsers = async () => {
      try {
        const data = await AsyncStorage.getItem('users');
        if (data) setUsers(JSON.parse(data));
      } catch (error) {
        console.log('Error loading users:', error);
      }
    };
    loadUsers();
  }, []);

  const addUser = async (newUser) => {
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    try {
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
    } catch (error) {
      console.log('Error saving users:', error);
    }
  };

  const deleteUser = async (id) => {
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
    try {
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
    } catch (error) {
      console.log('Error saving users:', error);
    }
  };

  const editUser = async (updatedUser) => {
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    setUsers(updatedUsers);
    try {
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
    } catch (error) {
      console.log('Error saving users:', error);
    }
  };

  return (
    <UserContext.Provider value={{ users, setUsers, addUser, deleteUser, editUser }}>
      {children}
    </UserContext.Provider>
  );
};
