import React from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions, Alert, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;
const cardSize = (screenWidth - 60) / 2; // 2 cards per row with margin

export default function HomeScreen({navigation}) {
const cards = [
  { title: "Upcoming Events", icon: "event", screen: "UpcomingEvents" },
  { title: "Activity", icon: "event-available", screen: "Activity" },
  { title: "News Letters", icon: "article", screen: "NewsLetters" },
  { title: "Bibliography", icon: "book", screen: "Bibliography" },
  { title: "About Us", icon: "info-outline", screen: "AboutUs" },
  { title: "Contact Us", icon: "phone", screen: "ContactUs" }
];

 const handleCardPress = (screen) => {
  navigation.navigate(screen);
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Title */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Welcome to EIACP NIOH</Text>
      </View>

      {/* Cards */}
      <View style={styles.grid}>
        {cards.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => handleCardPress(item.screen)}
          >
            <MaterialIcons name={item.icon} size={40} color="#4CAF50" />
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#6eb469",
    padding: 20,
    flex: 1,
  },
  header: {
    marginTop: 40,
    marginBottom: 40,
    alignItems: "center",
  },
  headerText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: cardSize,
    height: cardSize,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
});
