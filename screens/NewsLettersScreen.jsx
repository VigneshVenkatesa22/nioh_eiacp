import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const newsletters = [
  { id: "1", title: "Green Earth - Jan 2025", date: "2025-01-15", link: "https://example.com/jan2025" },
  { id: "2", title: "Sustainability Digest - Feb 2025", date: "2025-02-15", link: "https://example.com/feb2025" },
  { id: "3", title: "Eco Life - Mar 2025", date: "2025-03-15", link: "https://example.com/mar2025" },
];

export default function NewsLettersScreen() {
  const openNewsletter = (url) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => openNewsletter(item.link)}>
      <MaterialIcons name="article" size={40} color="#4CAF50" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>Published: {item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>News Letters</Text>
      <FlatList
        data={newsletters}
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
});
