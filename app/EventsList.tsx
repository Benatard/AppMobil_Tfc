"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const EventsList = () => {
  const [searchText, setSearchText] = useState("")
  const [priceRange, setPriceRange] = useState("€ 44 - 189")
  const [favorites, setFavorites] = useState<string[]>([])

  const toggleFavorite = (eventId: string) => {
    setFavorites((prev) => (prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]))
  }

  const events = [
    {
      id: "1",
      title: "Aston Villa FC vs Newcastle United FC Premier League",
      date: "août 16, 2025, 12:30 BST",
      time: "(12:30 WAT)",
      venue: "Villa Park, Birmingham, Royaume-Uni",
      teams: ["Aston Villa FC", "Newcastle United FC"],
      availableTickets: 855,
      price: 95,
      image: "/placeholder.svg?height=120&width=120",
    },
    {
      id: "2",
      title: "Brighton & Hove Albion FC vs Fulham FC Premier League",
      date: "août 16, 2025, 15:00 BST",
      time: "(15:00 WAT)",
      venue: "American Express Community Stadium, Brighton, Royaume-Uni",
      teams: ["Brighton & Hove Albion FC", "Fulham FC"],
      availableTickets: 334,
      price: 93,
      image: "/placeholder.svg?height=120&width=120",
    },
  ]

  const EventCard = ({ event, isHighlighted = false }: { event: any; isHighlighted?: boolean }) => (
    <View style={[styles.eventCard, isHighlighted && styles.eventCardHighlighted]}>
      <View style={styles.eventContent}>
        <Image source={{ uri: event.image }} style={styles.eventImage} />

        <View style={styles.eventDetails}>
          <View style={styles.eventHeader}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <TouchableOpacity style={styles.favoriteButton} onPress={() => toggleFavorite(event.id)}>
              <Text style={[styles.favoriteIcon, favorites.includes(event.id) && styles.favoriteIconActive]}>♡</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.eventInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📅</Text>
              <Text style={styles.infoText}>
                {event.date} {event.time}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📍</Text>
              <Text style={styles.infoTextLink}>{event.venue}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>👥</Text>
              <Text style={styles.infoTextLink}>{event.teams.join(", ")}</Text>
            </View>
          </View>

          <View style={styles.eventFooter}>
            <View>
              <Text style={styles.availableTickets}>{event.availableTickets} Billets disponibles</Text>
              <Text style={styles.price}>{event.price} €</Text>
            </View>
            <TouchableOpacity style={styles.buyButton}>
              <Text style={styles.buyButtonText}>Acheter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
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

        {/* Search and Filter Bar */}
        <View style={styles.searchBar}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchInputIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher.."
              placeholderTextColor="#9CA3AF"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          <TouchableOpacity style={styles.priceFilter}>
            <Text style={styles.priceFilterText}>{priceRange}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.sortButton}>
            <Text style={styles.sortIcon}>▲▼</Text>
          </TouchableOpacity>
        </View>

        {/* Events List */}
        <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
          <EventCard event={events[0]} />
          <EventCard event={events[1]} isHighlighted={true} />
        </ScrollView>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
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
  searchBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: "white",
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInputIcon: {
    fontSize: 16,
    marginRight: 8,
    color: "#6B7280",
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: "#111827",
  },
  priceFilter: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  priceFilterText: {
    fontSize: 16,
    color: "#6B7280",
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  sortIcon: {
    fontSize: 14,
    color: "#6B7280",
  },
  eventsList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  eventCard: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventCardHighlighted: {
    borderWidth: 2,
    borderColor: "#10B981",
  },
  eventContent: {
    flexDirection: "row",
    padding: 16,
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  eventDetails: {
    flex: 1,
  },
  eventHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  eventTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#6366F1",
    marginRight: 8,
  },
  favoriteButton: {
    padding: 4,
  },
  favoriteIcon: {
    fontSize: 20,
    color: "#10B981",
  },
  favoriteIconActive: {
    color: "#EF4444",
  },
  eventInfo: {
    gap: 6,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoIcon: {
    fontSize: 14,
    width: 16,
  },
  infoText: {
    fontSize: 14,
    color: "#6B7280",
    flex: 1,
  },
  infoTextLink: {
    fontSize: 14,
    color: "#10B981",
    flex: 1,
  },
  eventFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  availableTickets: {
    fontSize: 14,
    color: "#10B981",
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  buyButton: {
    backgroundColor: "#10B981",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
})

export default EventsList
