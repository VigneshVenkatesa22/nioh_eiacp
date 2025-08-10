import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const events = [
  { id: "1", title: "World Environment Day Celebration", date: "2025-06-05", location: "NIOH Campus", icon: "event" },
  { id: "2", title: "Community Tree Plantation", date: "2025-07-10", location: "City Park", icon: "park" },
  { id: "3", title: "Environmental Awareness Seminar", date: "2025-08-15", location: "Town Hall", icon: "groups" },
];

export default function UpcomingEventsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <MaterialIcons name={item.icon} size={40} color="#4CAF50" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>Date: {item.date}</Text>
        <Text style={styles.location}>Location: {item.location}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Upcoming Events</Text>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6eb469", // same as HomeScreen
    padding: 15,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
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
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  textContainer: {
    marginLeft: 15,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },
  location: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },
});
