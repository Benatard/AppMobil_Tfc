"use client"

import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const EventDetail = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ImageBackground
          source={{ uri: "/placeholder.svg?height=800&width=400" }}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.menuButton}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </TouchableOpacity>

            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>ticombo</Text>
              <Text style={styles.logoSubtext}>univers des événements</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.searchIconButton}>
                <Text style={styles.searchIcon}>🔍</Text>
              </TouchableOpacity>
              <View style={styles.profileButton}>
                <Text style={styles.profileText}>B</Text>
              </View>
            </View>
          </View>

          {/* Content Overlay */}
          <View style={styles.overlay}>
            <View style={styles.content}>
              <Text style={styles.mainTitle}>Antonio Orozco</Text>

              <Text style={styles.subtitle}>Antonio Orozco Las Palmas de Gran Canaria</Text>

              <View style={styles.eventInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📅</Text>
                  <Text style={styles.infoText}>sept. 13, 2025, 21:00 UTC (22:00 WAT)</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📍</Text>
                  <Text style={styles.infoText}>Gran Canaria Arena</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.buyButton}>
                <Text style={styles.buyButtonText}>Achetez vos billets maintenant</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(229, 231, 235, 0.3)",
  },
  menuButton: {
    padding: 8,
    gap: 3,
  },
  menuLine: {
    width: 20,
    height: 2,
    backgroundColor: "#374151",
  },
  logoContainer: {
    alignItems: "center",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#10B981",
  },
  logoSubtext: {
    fontSize: 12,
    color: "#6B7280",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  searchIconButton: {
    padding: 8,
  },
  searchIcon: {
    fontSize: 20,
    color: "#374151",
  },
  profileButton: {
    width: 40,
    height: 40,
    backgroundColor: "#6366F1",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  content: {
    alignItems: "center",
    maxWidth: 400,
    width: "100%",
  },
  mainTitle: {
    fontSize: 48,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 20,
    color: "white",
    textAlign: "center",
    marginBottom: 40,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  eventInfo: {
    alignItems: "center",
    gap: 16,
    marginBottom: 60,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoIcon: {
    fontSize: 18,
    color: "white",
  },
  infoText: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  buyButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buyButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
})

export default EventDetail
