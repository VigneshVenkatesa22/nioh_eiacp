import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function ContactUsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contact Us</Text>

      <View style={styles.card}>
        <MaterialIcons name="location-on" size={30} color="#4CAF50" />
        <Text style={styles.info}>EIACP NIOH, Ahmedabad, India</Text>
      </View>

      <TouchableOpacity
        style={styles.card}
        onPress={() => Linking.openURL("tel:+911234567890")}
      >
        <MaterialIcons name="phone" size={30} color="#4CAF50" />
        <Text style={styles.info}>+91 12345 67890</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => Linking.openURL("mailto:info@nioh.org")}
      >
        <MaterialIcons name="email" size={30} color="#4CAF50" />
        <Text style={styles.info}>info@nioh.org</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6eb469",
    padding: 15,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "white",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 3,
  },
  info: {
    marginLeft: 15,
    fontSize: 16,
    color: "#333",
  },
});
