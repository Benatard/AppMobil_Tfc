"use client"

import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const ProfileCompletion = () => {
  const completionItems = [
    { id: 1, title: "Carte d'identité", completed: false, icon: "❌" },
    { id: 2, title: "Identifiant social", completed: true, icon: "✅", socialIcons: ["f", "VK", "G"] },
    { id: 3, title: "Adresse e-mail vérifiée", completed: false, icon: "❌" },
    { id: 4, title: "Numéro de téléphone vérifié", completed: false, icon: "❌" },
    { id: 5, title: "Adresse postale", completed: false, icon: "❌" },
  ]

  const CircularProgress = ({ percentage }: { percentage: number }) => (
    <View style={styles.progressContainer}>
      <View style={styles.progressCircle}>
        <View style={[styles.progressFill, { transform: [{ rotate: `${(percentage / 100) * 360}deg` }] }]} />
        <View style={styles.progressInner}>
          <Text style={styles.progressText}>{percentage}%</Text>
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Complétez votre compte</Text>
          </View>

          {/* Progress Circle */}
          <View style={styles.progressSection}>
            <CircularProgress percentage={20} />
          </View>

          {/* Completion Items */}
          <View style={styles.itemsContainer}>
            {completionItems.map((item) => (
              <View key={item.id} style={styles.completionItem}>
                <View style={styles.itemLeft}>
                  <Text style={styles.itemIcon}>{item.icon}</Text>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                </View>
                {item.socialIcons && (
                  <View style={styles.socialIcons}>
                    {item.socialIcons.map((social, index) => (
                      <View key={index} style={styles.socialIcon}>
                        <Text style={styles.socialIconText}>{social}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>

          {/* Verify Button */}
          <TouchableOpacity style={styles.verifyButton}>
            <Text style={styles.verifyButtonText}>Vérifier plus d'infos</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Floating Help Button */}
        <TouchableOpacity style={styles.helpButton}>
          <View style={styles.helpIcon}>
            <Text style={styles.helpIconText}>🤖</Text>
          </View>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    backgroundColor: "#E5E7EB",
    padding: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#6B7280",
    textAlign: "center",
  },
  progressSection: {
    backgroundColor: "white",
    paddingVertical: 40,
    alignItems: "center",
  },
  progressContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  progressCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#F3F4F6",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  progressFill: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#10B981",
    borderWidth: 20,
    borderColor: "transparent",
    borderTopColor: "#10B981",
  },
  progressInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#10B981",
  },
  itemsContainer: {
    backgroundColor: "white",
  },
  completionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  itemIcon: {
    fontSize: 20,
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 16,
    color: "#6B7280",
    flex: 1,
  },
  socialIcons: {
    flexDirection: "row",
    gap: 8,
  },
  socialIcon: {
    width: 32,
    height: 32,
    backgroundColor: "#6B7280",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  socialIconText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  verifyButton: {
    margin: 20,
    paddingVertical: 16,
    alignItems: "center",
  },
  verifyButtonText: {
    fontSize: 16,
    color: "#10B981",
    fontWeight: "600",
  },
  helpButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  helpIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  helpIconText: {
    fontSize: 24,
  },
})

export default ProfileCompletion
