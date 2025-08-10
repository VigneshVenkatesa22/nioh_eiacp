import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const bibliography = [
  { id: "1", title: "Climate Change and Health", author: "World Health Organization", link: "https://example.com/climate-health" },
  { id: "2", title: "Sustainable Development Goals Report", author: "United Nations", link: "https://example.com/sdg-report" },
  { id: "3", title: "Biodiversity Conservation Guide", author: "National Geographic", link: "https://example.com/biodiversity" },
];

export default function BibliographyScreen() {
  const openResource = (url) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => openResource(item.link)}>
      <MaterialIcons name="book" size={40} color="#4CAF50" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.author}>By: {item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bibliography</Text>
      <FlatList
        data={bibliography}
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
  author: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },
});
