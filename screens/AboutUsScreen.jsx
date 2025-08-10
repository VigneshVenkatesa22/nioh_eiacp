import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutUsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>About Us</Text>
      <Text style={styles.paragraph}>
        The EIACP (Environmental Information, Awareness, Capacity Building and
        Livelihood Programme) at NIOH aims to promote environmental awareness,
        encourage sustainable practices, and foster community involvement in
        environmental conservation.
      </Text>
      <Text style={styles.paragraph}>
        Our mission is to educate and empower individuals and organizations to
        take proactive steps towards protecting the environment through various
        initiatives, events, and workshops.
      </Text>
      <Text style={styles.paragraph}>
        We collaborate with local communities, educational institutions, and
        government bodies to create impactful environmental programs.
      </Text>
    </ScrollView>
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
    marginBottom: 15,
    textAlign: "center",
    color: "white",
  },
  paragraph: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 15,
    lineHeight: 22,
  },
});
