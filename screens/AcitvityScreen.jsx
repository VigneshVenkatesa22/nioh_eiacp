import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const activities = [
  { id: "1", title: "Tree Plantation Drive", date: "2025-08-20", icon: "park" },
  { id: "2", title: "Cleanliness Campaign", date: "2025-08-25", icon: "cleaning-services" },
  { id: "3", title: "Recycling Workshop", date: "2025-08-30", icon: "recycling" },
  { id: "4", title: "Energy Conservation Seminar", date: "2025-09-05", icon: "lightbulb" },
];

export default function ActivityScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <MaterialIcons name={item.icon} size={40} color="#4CAF50" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>Date: {item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Activities</Text>
      <FlatList
        data={activities}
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
    color: "white", // white text for visibility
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
});
