"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Vue d'ensemble du compte</Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "overview" && styles.activeTab]}
            onPress={() => setActiveTab("overview")}
          >
            <Text style={[styles.tabText, activeTab === "overview" && styles.activeTabText]}>Vue d'ensemble</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "edit" && styles.activeTab]}
            onPress={() => setActiveTab("edit")}
          >
            <Text style={[styles.tabText, activeTab === "edit" && styles.activeTabText]}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Content */}
        <View style={styles.profileContent}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>?</Text>
            </View>
          </View>

          <Text style={styles.userName}>Benatard yav</Text>
          <Text style={styles.userEmail}>www.benatardyav@gmail.com</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  header: {
    padding: 20,
    backgroundColor: "white",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#8B5CF6",
  },
  tabText: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  activeTabText: {
    color: "white",
  },
  profileContent: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    marginBottom: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 48,
    color: "white",
    fontWeight: "bold",
  },
  userName: {
    fontSize: 28,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 12,
  },
  userEmail: {
    fontSize: 16,
    color: "#9CA3AF",
  },
})

export default ProfileScreen
