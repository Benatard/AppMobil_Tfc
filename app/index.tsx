"use client"

import { Link } from "expo-router"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

export default function Index() {
  const menuItems = [
    {
      category: "Profil & Compte",
      items: [
        { name: "Profile", href: "/Profile", icon: "👤", description: "Gestion du profil utilisateur" },
        { name: "ProfileScreen", href: "/ProfileScreen", icon: "📋", description: "Vue d'ensemble du compte" },
        { name: "ProfileCompletion", href: "/ProfileCompletion", icon: "✅", description: "Compléter votre profil" },
      ],
    },
    {
      category: "Événements & Billets",
      items: [
        { name: "EventsList", href: "/EventsList", icon: "🎫", description: "Liste des événements" },
        { name: "EventDetail", href: "/EventDetail", icon: "🎪", description: "Détails d'un événement" },
        { name: "StadiumSeating", href: "/StadiumSeating", icon: "🏟️", description: "Plan du stade" },
        { name: "TicketCard", href: "/TicketCard", icon: "🎟️", description: "Carte de billet" },
        { name: "FootballMatches", href: "/FootballMatches", icon: "", description: "FootballMatches" },
        { name: "TicketingHome", href: "/TicketingHome", icon: "", description: "TicketingHome" },
      ],
    },
    {
      category: "Paiement & Achat",
      items: [{ name: "PaymentForm", href: "/PaymentForm", icon: "💳", description: "Formulaire de paiement" }],
    },
    {
      category: "Interface & Navigation",
      items: [
        { name: "Navbar", href: "/Navbar", icon: "🧭", description: "Barre de navigation" },
        { name: "LoginModal", href: "/LoginModal", icon: "🔐", description: "Modal de connexion" },
      ],
    },
    {
      category: "Général",
      items: [
        { name: "About", href: "/About", icon: "ℹ️", description: "À propos de l'app" },
        { name: "App", href: "/App", icon: "📱", description: "Application principale" },
      ],
    },
  ]

  const MenuCard = ({ item }: { item: any }) => (
    <Link href={item.href} asChild>
      <TouchableOpacity style={styles.menuCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>{item.icon}</Text>
          <Text style={styles.cardTitle}>{item.name}</Text>
        </View>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <View style={styles.cardArrow}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      </TouchableOpacity>
    </Link>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>All Navigation</Text>
          <Text style={styles.appSubtitle}>Univers des événements</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {menuItems.map((category, categoryIndex) => (
            <View key={categoryIndex} style={styles.categorySection}>
              <Text style={styles.categoryTitle}>{category.category}</Text>
              <View style={styles.categoryGrid}>
                {category.items.map((item, itemIndex) => (
                  <MenuCard key={itemIndex} item={item} />
                ))}
              </View>
            </View>
          ))}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Développé avec React Native</Text>
            <Text style={styles.footerVersion}>Version 1.0.0</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4b2ac0ef",
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  appSubtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.9)",
    fontWeight: "500",
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  categorySection: {
    marginTop: 32,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 16,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  categoryGrid: {
    gap: 12,
  },
  menuCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    position: "relative",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#374151",
    flex: 1,
  },
  cardDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  cardArrow: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    backgroundColor: "#08e8ecff",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowText: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  footerText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 4,
  },
  footerVersion: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.6)",
  },
})
