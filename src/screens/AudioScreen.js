import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Modal, Pressable, Image} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Audio } from "expo-av";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function AddNewItemScreen() {
  const navigation = useNavigation();

  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingName, setRecordingName] = useState("");
  const [recordings, setRecordings] = useState([]);
  const [isDialogVisible, setDialogVisible] = useState(false);


  const startRecording = async () => {
    try {
      // Request microphone permissions
      await Audio.requestPermissionsAsync();
      
      // Set audio mode for recording
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true, // Ensure playback works in silent mode
      });
  
      // Start the recording
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(recording);
      setIsRecording(true);
    } catch (err) {
      console.error("Failed to start recording:", err);
    }
  };
  
  // Function to stop recording audio
  const stopRecording = async () => {
    try {
      await recording.stopAndUnloadAsync();
      setIsRecording(false);
      setDialogVisible(true);
    } catch (err) {
      console.error("Failed to stop recording:", err);
    }
  };
  
  // Save the recording with a name
  const saveRecording = async () => {
    if (recordingName.trim()) {
      const newRecording = { name: recordingName, uri: recording.getURI() };
      const updatedRecordings = [...recordings, newRecording];
      
      // Update state and AsyncStorage
      setRecordings(updatedRecordings);
      setDialogVisible(false);
      setRecordingName("");
  
      try {
        await AsyncStorage.setItem('recordings', JSON.stringify(updatedRecordings));
        console.log('Recordings saved to AsyncStorage');
      } catch (error) {
        console.error('Error saving recordings to AsyncStorage:', error);
      }
    }
  };
  // Function to play a selected recording
  const playRecording = async (uri) => {
    try {
      const { sound } = await Audio.Sound.createAsync({ uri });
      await sound.setVolumeAsync(1.0);
      await sound.playAsync();
    } catch (error) {
      console.error("Error playing the recording:", error);
    }
  };
  
 // Load recordings from AsyncStorage 
  useEffect(() => {
    const loadRecordings = async () => {
      try {
        const storedRecordings = await AsyncStorage.getItem('recordings');
        if (storedRecordings) {
          setRecordings(JSON.parse(storedRecordings));
        }
      } catch (error) {
        console.error('Error loading recordings from AsyncStorage:', error);
      }
    };
    loadRecordings();
  }, []);
  // Delete a recording from state and AsyncStorage
  const deleteRecording = async (index) => {
    const updatedRecordings = recordings.filter((_, i) => i !== index);
    setRecordings(updatedRecordings);
  
    try {
      await AsyncStorage.setItem('recordings', JSON.stringify(updatedRecordings));
      console.log('Recording deleted and updated in AsyncStorage');
    } catch (error) {
      console.error('Error updating AsyncStorage after deleting recording:', error);
    }
  };
  
  return (
    <View style={styles.container}>

      {/* Banner at the top */}
      <View style={styles.banner}>
        <Text style={styles.appName}>Voice Notes</Text>
      </View>

      <View style={styles.audioContainer}>

        {/* Audio controls */}
        <View style={styles.audioControls}>
          <TouchableOpacity
            style={[styles.audioButton, isRecording && styles.audioButtonActive]}
            onPress={isRecording ? stopRecording : startRecording}
          >
            <Image source={require("../../assets/mic.png")} style={styles.icon} />
            <Text style={styles.audioButtonText}>
              {isRecording ? "Stop Recording" : "Start recording"}
            </Text>
          </TouchableOpacity>
        </View>

        {recordings.map((rec, index) => (
        <View key={index} style={styles.recordingItem}>
          <Text>{rec.name}</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons
              style={styles.recordingIcon}
              name="play"
              size={20}
              color="green"
              onPress={async () => await playRecording(rec.uri)}
            />
            <Ionicons
              style={styles.recordingIcon}
              name="trash"
              size={20}
              color="red"
              onPress={() => deleteRecording(index)}
            />
          </View>
        </View>
        ))}

        <Modal visible={isDialogVisible} animationType="slide">
          <View style={styles.modalContent}>
            <Text>Enter Recording Name:</Text>
            <TextInput
              style={styles.modalInput}
              value={recordingName}
              onChangeText={setRecordingName}
            />
            <Pressable onPress={saveRecording} style={styles.modalButton}>
              <Text>Save</Text>
            </Pressable>
            <Pressable
              onPress={() => setDialogVisible(false)}
              style={styles.modalButton}
            >
              <Text>Cancel</Text>
            </Pressable>
          </View>
        </Modal>

      </View>

      {/* bottom buttons: map, home, calendar */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Map")}>
          <Ionicons name="map" size={30} color="#fff" />
          <Text style={styles.buttonText}>Map</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Home")}>
          <Ionicons name="home" size={30} color="#fff" />
          <Text style={styles.buttonText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Audio")}>
          <Ionicons name="mic" size={30} color="#fff" />
          <Text style={styles.buttonText}>Voice Note</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Calendar")}>
          <Ionicons name="calendar" size={30} color="#fff" />
          <Text style={styles.buttonText}>Calendar</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1
   },
   banner: {
    width: '100%',
    height: 130,
    backgroundColor: "white",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 50,
  },
  appName: {
    fontSize: 30,
    color: "#d15400",
    fontWeight: "bold",
    marginTop: 50,
    letterSpacing: -1,
  },
  icon: {
    width: 35,
    height: 35,
    marginRight: 20,
  },
  audioContainer:{
    paddingLeft: 20,
    paddingRight: 20,
  },
  audioControls: { 
    flexDirection: "row", 
    justifyContent: "center", 
  },
  audioButton: { 
    backgroundColor: 'grey', 
    padding: 10, 
    paddingRight: 20, 
    paddingLeft: 20, 
    borderRadius: 8, 
    marginBottom: 40,
    alignItems:'center', 
    justifyContent:'center', 
    flexDirection: 'row',
  },
  audioButtonActive: { 
    backgroundColor: "red" 
  },
  audioButtonText: { 
    color: "white", 
    fontSize: 20,
  },
  saveButton: { 
    backgroundColor: "#d15400", 
    padding: 15, 
    borderRadius: 8, 
    alignItems: "center",
  },
  saveButtonText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 20,
  },
  recordingItem: {
    backgroundColor: 'white',
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  recordingIcon: {
    color: 'white',
    backgroundColor: '#d15400',
    borderRadius: 40,
    padding: 10,
    marginLeft: 10,
  },
  modalContent: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: "80%",
    marginBottom: 20,
  },
  modalButton: {
    padding: 10,
    backgroundColor: "#d15400",
    borderRadius: 8,
    marginBottom: 10,
  },
  bottomButtonsContainer: {
    backgroundColor: "#d15400",
    flexDirection: "row",
    justifyContent: "space-around",
    position: "absolute",
    bottom: 0,
    paddingBottom: 20,
    width: "100%",
  },
  button: {
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    marginTop: 5,
  },
});
