import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Linking,
} from "react-native";
import * as Location from "expo-location";

export default function App() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    try {
      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        alert("Location permission denied");
        setLoading(false);
        return;
      }

      const currentLocation =
        await Location.getCurrentPositionAsync({});

      setLocation(currentLocation.coords);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      alert("Unable to get location");
    }
  };

  const openMap = () => {
    if (!location) return;

    const url = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Expo Location Demo
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={getLocation}
      >
        <Text style={styles.buttonText}>
          Get Current Location
        </Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          style={{ marginTop: 20 }}
        />
      )}

      {location && (
        <View style={styles.card}>
          <Text style={styles.text}>
            Latitude:
          </Text>
          <Text>{location.latitude}</Text>

          <Text style={styles.text}>
            Longitude:
          </Text>
          <Text>{location.longitude}</Text>

          <TouchableOpacity
            style={[styles.button, { marginTop: 20 }]}
            onPress={openMap}
          >
            <Text style={styles.buttonText}>
              Open in Google Maps
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
  },

  text: {
    fontWeight: "bold",
    marginTop: 10,
  },

});