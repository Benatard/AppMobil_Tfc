"use client"

import { useState } from "react"
import { View, TouchableOpacity, Text, StyleSheet } from "react-native"
import EventsList from "./EventsList"
import EventDetail from "./EventDetail"

const Navbar = () => {
  const [currentScreen, setCurrentScreen] = useState("list")

  return (
    <View style={styles.container}>
      {currentScreen === "list" ? <EventsList /> : <EventDetail />}

      {/* Navigation for demo */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navButton, currentScreen === "list" && styles.navButtonActive]}
          onPress={() => setCurrentScreen("list")}
        >
          <Text style={[styles.navButtonText, currentScreen === "list" && styles.navButtonTextActive]}>Liste</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, currentScreen === "detail" && styles.navButtonActive]}
          onPress={() => setCurrentScreen("detail")}
        >
          <Text style={[styles.navButtonText, currentScreen === "detail" && styles.navButtonTextActive]}>Détail</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navigation: {
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 25,
    padding: 4,
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 20,
  },
  navButtonActive: {
    backgroundColor: "#10B981",
  },
  navButtonText: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  navButtonTextActive: {
    color: "white",
  },
})

export default Navbar
