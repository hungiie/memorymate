import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Modal, Pressable, Image} from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from "@react-navigation/native";
import { db } from "../firebaseConfig.js";
import { getFirestore } from 'firebase/firestore'
import { collection, addDoc } from "firebase/firestore";

export default function AddNewItemScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { setTasks } = route.params; // Access passed parameters

  // State variables
  const [task, setTask] = useState("");
  const [location, setLocation] = useState("");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  // Save task to Firestore and update local state
  const saveTaskToFirestore = async () => {
    const formattedDate = selectedDate.toLocaleDateString('en-CA').split("T")[0]; // Outputs YYYY-MM-DD
    navigation.navigate("Home");

    if (task.trim()) {
      // Optimistically update tasks with a placeholder location
      setTasks((prevTasks) => ({
        ...prevTasks,
        [formattedDate]: [
          ...(prevTasks[formattedDate] || []),
          { text: task, checked: false, location: "37.78825,-122.4324" }, // Default optimistic location
        ],
      }));
  
      try {
        // Save task to Firestore
        await addDoc(collection(db, "tasks"), {
          text: task,
          date: formattedDate,
          location: location,
          checked: false,
        });
  
        console.log("Task saved to Firestore with location:", task);
      } 
      catch (error) {
        console.log("this is the error:" + error);
      }
    } else {
      alert("Task description cannot be empty.");
    }
  };
  
  
  
  return (
    <View style={styles.container}>

      {/* Banner at the top */}
      <View style={styles.banner}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
            <Image source={require("../../assets/gobackbutton.png")} style={styles.goBackButton} />
        </TouchableOpacity>
        <Text style={styles.appName}>Add a New Task</Text>
      </View>

      <View style={styles.addNewTaskContainer}>

        {/* Task Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter your task"
          value={task}
          onChangeText={setTask}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter location"
          value={location}
          onChangeText={setLocation}
        />

        {/* Date Picking */}
        <View style={styles.dateContainer}>
          <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
            <Text style={styles.datePickerText}>
              Choose date: 
            </Text>
          </TouchableOpacity>
          <Text style={styles.chosenDate}>
            {` ${selectedDate.toLocaleDateString("en-CA", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}`}
          </Text>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={(event, date) => {
              setShowDatePicker(false);
              if (date) setSelectedDate(date);
            }}
          />
        )}

        {/* Save Task button */}
        <TouchableOpacity onPress={saveTaskToFirestore} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Task</Text>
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
  goBackButton: {
    width: 30,
    height: 30,
    position: 'absolute',
    top: 10,
    left: -70,
  },

  addNewTaskContainer: {
    paddingLeft: 30,
    paddingRight: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 18,
    fontSize: 20,
    marginBottom: 18,
  },
  icon: {
    width: 35,
    height: 35,
    marginRight: 20,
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
    marginBottom: 20,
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

  dateContainer:{
    marginTop: 50,
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePickerButton: { 
    padding: 15, 
    backgroundColor: "#e0ab19", 
    borderRadius: 8, 
    marginRight: 10,
  },
  datePickerText: { 
    color: "#fff", 
    fontWeight: "bold",
    textAlign: 'center', 
    fontSize: 20,
  },
  chosenDate: { 
    fontSize: 20,
    color: "black", 
    fontWeight: "bold",
    textAlign: 'center', 
  },
});
