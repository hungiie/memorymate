import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "react-native-vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";  // Import AsyncStorage
import { collection, query, orderBy, getDocs, deleteDoc, where } from "firebase/firestore";
import { db } from "../firebaseConfig.js";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [ tasks, setTasks ] = useState('');
  const [userName, setUserName] = useState('');  // Sitate to store the user's name

  const formatDate = (date) => {
    const localDate = new Date(date);
    // Adjusting for the local timezone, if necessary.
    localDate.setHours(localDate.getHours() + localDate.getTimezoneOffset() / 60);
    return localDate.toLocaleDateString("en-CA", { 
      year: "numeric", 
      month: "short", 
      day: "numeric" 
    });
  };

  useEffect(() => {
    // Fetch user name from AsyncStorage when the screen loads
    const fetchUserName = async () => {
      try {
        const name = await AsyncStorage.getItem('@user_name');
        if (name) {
          setUserName(name);  // Set the user's name if it exists
        }
      } catch (error) {
        console.error("Failed to fetch user name", error);
      }
    };

    fetchUserName();  // Call the function to fetch the name

    // Fetching tasks data from Firestore
    const fetchTasks = async () => {
      try {
        const tasksCollection = query(
          collection(db, "tasks"),
          orderBy("date", "asc")
        );
        const taskSnapshot = await getDocs(tasksCollection);
        const taskData = taskSnapshot.docs.reduce((acc, doc) => {
          const data = doc.data();
          const date = data.date;
          if (!acc[date]) acc[date] = [];
          acc[date].push({ text: data.text, checked: data.checked });
          return acc;
        }, {});
        setTasks(taskData);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };
    fetchTasks();
  }, [setTasks]);

  // Re-fetch user name if it changes in AsyncStorage
  useEffect(() => {
    const updateUserName = async () => {
      const name = await AsyncStorage.getItem('@user_name');
      if (name) {
        setUserName(name);
      }
    };

    const intervalId = setInterval(updateUserName, 1000);  // Check for name changes every second

    // Cleanup function to clear the interval
    return () => clearInterval(intervalId);
  }, []);

  // Toggle checkbox for task completion
  const toggleCheckbox = (day, index) => {
    const updatedTasks = { ...tasks };
    updatedTasks[day][index].checked = !updatedTasks[day][index].checked;
    setTasks(updatedTasks);
  };

  const removeAllTasks = async (day) => {
    const updatedTasks = { ...tasks };
    delete updatedTasks[day];
    setTasks(updatedTasks);

    try {
      const tasksQuery = query(collection(db, "tasks"), where("date", "==", day));
      const querySnapshot = await getDocs(tasksQuery);
      const deletePromises = querySnapshot.docs.map((doc) => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
    } catch (error) {
      console.error("Error deleting tasks:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <View style={styles.textContainer}>
          <Text style={styles.appName}>Home</Text>
          {userName && <Text style={styles.userName}>Hello, {userName}!</Text>}
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")} style={styles.settingsButton}>
          <Ionicons name="settings" size={30} color="#d15400" />
        </TouchableOpacity>
      </View>

      {/* Scrollable area of different tasks */}
      <ScrollView contentContainerStyle={styles.scrollableArea}>

      {/* 
      Sort through all the entries in (task) 
      Reorder them so that tasks with date closer to today's date is positioned on top
      Display the tasks in containers based on their dates
      */}
      {Object.entries(tasks)
          .sort(([dateA], [dateB]) => new Date(dateA) - new Date(dateB)) // Sort by date
          .map(([date, tasksForDate]) => (
            tasksForDate.length > 0 && (

              // Container for each day
              <View key={date} style={styles.dailyToDoListContainer}>
                <View style={styles.dateHeader}>
                  <Text style={styles.dateText}>{formatDate(date)}</Text>

                  {/* Button to remove the day and all its tasks */}
                  <TouchableOpacity onPress={() => removeAllTasks(date)} style={styles.removeButton}>
                    <Text style={styles.removeButtonText}>x</Text>
                  </TouchableOpacity>
                </View>

                {/* formatting so that each task has a checkbox to its left */}
                {tasksForDate.map((task, index) => (
                  <View key={index} style={styles.individualToDoItemContainer}>
                    <TouchableOpacity
                      style={[styles.checkbox, task.checked && styles.checkedCheckbox]}
                      onPress={() => toggleCheckbox(date, index)}
                    >
                      {task.checked && <Text style={styles.checkmark}>✓</Text>}
                    </TouchableOpacity>
                    <Text style={[styles.toDoText, task.checked && styles.strikethrough]}>{task.text}</Text>
                  </View>
                ))}
              </View>
            )
          ))}
      </ScrollView>

      {/* button to add new task */}
      <TouchableOpacity
        style={styles.addToDoItemButton}
        onPress={() =>
          navigation.navigate("Add New", {
            setTasks,
          })
        }
      >
        <Text style={styles.addNewText}>Add new to-do item!</Text>
      </TouchableOpacity>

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
    alignItems: 'center', // Center the entire container
  },
  banner: {
    width: "100%",
    height: 180,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    flexDirection: "row", 
    justifyContent: "center", 
    alignItems: "center", 
    paddingHorizontal: 20,
  },
  textContainer: {
    alignItems: "center",
  },
  appName: {
    fontSize: 30,
    color: "#d15400",
    fontWeight: "bold",
    letterSpacing: -1,
    marginTop: 50,
  },
  userName: {
    fontSize: 18,
    color: "#d15400",
    marginTop: 10,
  },
  settingsButton: {
    position: "absolute",
    right: 20,
    top: 40,
  },
  scrollableArea: {
    paddingTop: 40,
    paddingBottom: 200,
  },
  dailyToDoListContainer: {
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    width: 320,
    borderRadius: 10,
    paddingLeft: 30,
    paddingRight: 30,
    paddingTop: 40,
    paddingBottom: 40,
    marginBottom: 30,
    alignSelf: 'center', // Center this container
  },
  dateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  dateText: {
    fontSize: 25,
    fontWeight: "bold",
    letterSpacing: -0.5,
  },
  removeButton: {
    padding: 5,
    backgroundColor: "grey",
    borderRadius: 15,
  },
  removeButtonText: {
    textAlign: "center",
    color: "white",
    width: 30,
    height: 30,
    fontSize: 20,
    fontWeight: "bold",
  },
  individualToDoItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 5,
    paddingRight: 30,
  },
  toDoText: {
    fontSize: 20,
    letterSpacing: 0.5,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderWidth: 2,
    borderColor: "black",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkedCheckbox: {
    backgroundColor: "#d15400",
    borderColor: "#d15400",
  },
  checkmark: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
  },
  strikethrough: {
    textDecorationLine: "line-through",
    color: "#b5b5b5",
  },
  addToDoItemButton: {
    justifyContent: "space-around",
    position: "absolute",
    bottom: 130,
    backgroundColor: '#d15400',
    width: 280,
    height: 70,
    borderRadius: 12,
    alignItems: 'center',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  addNewText: {
    fontSize: 20,
    color: "#fff",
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




