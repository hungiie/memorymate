import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "react-native-vector-icons";
import { Calendar } from "react-native-calendars";
import { collection, query, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig.js";
import axios from 'axios';
import { Audio } from 'expo-av';

export default function CalendarScreen() {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); // Default to today
  const [audio, setAudio] = useState(null);

  // Fetch tasks from Firestore when the component mounts
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Query Firestore to get all tasks
        const tasksQuery = query(collection(db, "tasks"));
        const querySnapshot = await getDocs(tasksQuery);
        
        // Organize tasks by date
        const tasksByDate = {};
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const { date, text, location } = data;
          
          // Initialize the date array if it doesn't exist
          if (!tasksByDate[date]) {
            tasksByDate[date] = [];
          }
          tasksByDate[date].push({ text, location });
        });
        // Update state tasks
        setTasks(tasksByDate);
      } catch (error) {
        console.error("Error fetching tasks: ", error);
      }
    };
    fetchTasks();
  }, []);
  // Convert tasks to speech and play it
  const speakTasks = async () => {
    // Get tasks for the selected date
    const tasksForSelectedDate = tasks[selectedDate];
    const textToSpeak = tasksForSelectedDate?.length
      ? tasksForSelectedDate.map(task => `${task.text} at ${task.location || "no location"}`).join(", ")
      : "No tasks for today.";
  
    try {
      // Google Text-to-Speech API to synthesize speech
      const response = await axios.post(
        "https://texttospeech.googleapis.com/v1/text:synthesize?key=AIzaSyBbFPT-dSVqQltOIRWLwbO0VnGBmYSnDPk",
        {
          input: { text: textToSpeak },
          voice: { languageCode: "en-US", ssmlGender: "FEMALE" },
          audioConfig: { 
            audioEncoding: "MP3", 
            volumeGainDb: 16,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
  
      const { audioContent } = response.data;
      // Play speech using Expo Audio API
      const { sound } = await Audio.Sound.createAsync(
        { uri: `data:audio/mp3;base64,${audioContent}` }
      );
      setAudio(sound);
      await sound.playAsync();
    } catch (error) {
      console.error("Error with TTS: ", error.response?.data || error.message);
    }
  };
  
  

  return (
    <View style={styles.container}>
      {/* Banner at the top */}
      <View style={styles.banner}>
        <Text style={styles.appName}>Calendar</Text>
      </View>

      <Calendar
        onDayPress={(day) => {
          setSelectedDate(day.dateString);
        }}
        markedDates={{
          ...Object.keys(tasks).reduce((acc, date) => {
            acc[date] = { marked: true };
            return acc;
          }, {}),
          [selectedDate]: { selected: true, marked: true },
        }}
        theme={{
          selectedDayBackgroundColor: "#d15400",
          todayTextColor: "#d15400",
          arrowColor: "#d15400",
        }}
      />

      {/* Speak Tasks Button */}
      <TouchableOpacity style={styles.speakButton} onPress={speakTasks}>
        <Text style={styles.speakButtonText}>Speak Today's Tasks</Text>
      </TouchableOpacity>

      {/* Task List */}
      <View style={styles.taskContainer}>
        <FlatList
          data={tasks[selectedDate]}
          keyExtractor={(item, index) => `${selectedDate}-${index}`}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskText}>{item.text}</Text>
              <Text style={styles.taskLocation}>
                {item.location || "No location"}
              </Text>
            </View>
          )}
        />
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
    flex: 1,
  },
  banner: {
    width: '100%',
    height: 130,
    backgroundColor: "white",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  appName: {
    fontSize: 30,
    color: "#d15400",
    fontWeight: "bold",
    marginTop: 50,
    letterSpacing: -1,
  },
  taskContainer: {
    flex: 1,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  taskItem: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  taskText: {
    fontSize: 18,
  },
  taskLocation: {
    fontSize: 16,
    color: "#888",
    marginTop: 5,
  },
  speakButton: {
    marginTop: 20,
    backgroundColor: "#d15400",
    width: 300,
    padding: 10,
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
  },
  speakButtonText: {
    color: "#fff",
    fontSize: 18,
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
