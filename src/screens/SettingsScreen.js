import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    const fetchName = async () => {
      try {
        const savedName = await AsyncStorage.getItem('@user_name'); // Retrieve the name
        if (savedName) {
          setName(savedName); // Display the saved name
        }
      } catch (error) {
        console.error('Error fetching name', error);
      }
    };

    fetchName(); // Call the function to fetch the name
  }, []);

  // Save the new name to AsyncStorage and update the displayed name
  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('@user_name', newName); // Save the new name
      setName(newName); // Update displayed name
      setModalVisible(false); // Close modal
    } catch (error) {
      console.error('Error saving name', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Banner with Back Button */}
      <View style={styles.banner}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#d15400" />
        </TouchableOpacity>
        <Text style={styles.appName}>Settings</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Ionicons name="person-circle" size={100} color="#d15400" style={styles.profileIcon} />
        <Text style={styles.profileText}>Name: {name || 'Your Name'}</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Name</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Name Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={newName}
              onChangeText={setNewName}
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  banner: {
    width: '100%',
    height: 130,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    marginTop: 50,
    marginRight: 10,
  },
  appName: {
    fontSize: 24,
    color: '#d15400',
    fontWeight: 'bold',
    marginTop: 50,
    flex: 1,
    textAlign: 'center',
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 30,
  },
  profileIcon: {
    marginBottom: 10,
  },
  profileText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
    marginTop: 10,
  },
  editButton: {
    backgroundColor: '#d15400',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#d15400',
    paddingVertical: 10,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#aaa',
    paddingVertical: 10,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
