import { View, Text, StyleSheet, TouchableOpacity, TextInput, Button } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Ionicons } from "react-native-vector-icons";
import Geocoder from "react-native-geocoding";
import MapView, { Marker } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig.js";

// Initialize Geocoder with API key
Geocoder.init("AIzaSyCVmhmjFILaRrEb_gzL-r206Lh5HXVEw90");

const MapScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [tasksWithLocation, setTasksWithLocation] = useState([]);

  const mapRef = useRef(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [marker, setMarker] = useState(null); // Temporary marker

  useEffect(() => {
    // Fetch tasks from Firestore
    const fetchTasks = async () => {
      try {
        const tasksSnapshot = await getDocs(collection(db, "tasks"));
        const tasks = [];
        tasksSnapshot.forEach((doc) => {
          const data = doc.data();
          tasks.push(data);
        });

        // Convert locations from string to lat/lng and set to tasks
        const tasksWithCoordinates = await Promise.all(tasks.map(async (task) => {
          const location = task.location;
          const geoData = await Geocoder.from(location); // Geocode location string
          const { lat, lng } = geoData.results[0].geometry.location;

          return {
            ...task,
            lat,
            lng,
          };
        }));

        setTasksWithLocation(tasksWithCoordinates); // Update state with tasks and coordinates
      } catch (error) {
        console.error("Error fetching tasks with location:", error);
      }
    };

    fetchTasks();
  }, []);

  const { latitude, longitude } = route.params || {};

  const performSearch = async () => {
    try {
      const json = await Geocoder.from(searchLocation);
      const location = json.results[0].geometry.location;
      const searchedLocation = {
        latitude: location.lat,
        longitude: location.lng,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };
      
     // Move the map camera to the searched location
      mapRef.current?.animateCamera(
        { center: searchedLocation, zoom: 15 },
        { duration: 2000 }
      );
    } catch (error) {
      console.warn('Error performing search:', error);
    }
  };
  // Center the map on passed coordinates when provided
  useEffect(() => {
    if (latitude && longitude) {
      mapRef.current?.animateCamera(
        {
          center: {
            latitude: latitude,
            longitude: longitude,
          },
          zoom: 15,
        },
        { duration: 2000 }
      );
      setMarker({ latitude, longitude });
    }
  }, [latitude, longitude]);

  return (
    <View style={styles.container}>

      <View style={styles.banner}>
        <Text style={styles.appName}>Map</Text>
      </View>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          onChangeText={setSearchLocation}
          value={searchLocation}
          placeholder="Enter location - name or address"
        />
        <View style={styles.buttonView}>
          <Button title="Search" onPress={performSearch} />
        </View>
      </View>

      <MapView
        style={styles.map}
        ref={mapRef}
        initialRegion={{
          latitude: 49.2827, 
          longitude: -123.1207, 
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsMyLocationButton
        showsUserLocation
      >
        {tasksWithLocation.map((task, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: task.lat,
              longitude: task.lng,
            }}
            title={task.text} 
            description={`Location: ${task.location} | Date: ${new Date(task.date).toLocaleDateString()}`}
          />
        ))}
      </MapView>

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
};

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
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  appName: {
    fontSize: 30,
    color: "#d15400",
    fontWeight: "bold",
    marginTop: 50,
    letterSpacing: -1,
  },
  searchRow: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginRight: 10,
    fontSize: 16, 
    color: '#000', 
    backgroundColor: '#fff', 
  },
  buttonView: {
    flex: 0.3,
  },
  map: {
    flex: 1,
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

export default MapScreen;
