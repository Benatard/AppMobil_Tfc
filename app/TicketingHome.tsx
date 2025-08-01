"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const TicketingHome = () => {
  const [searchText, setSearchText] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [favorites, setFavorites] = useState<string[]>([])

  const categories = [
    { id: "all", name: "Tous", icon: "⚽" },
    { id: "popular", name: "Populaires", icon: "🔥" },
    { id: "weekend", name: "Ce Week-end", icon: "📅" },
    { id: "champions", name: "Champions League", icon: "🏆" },
    { id: "national", name: "Équipe Nationale", icon: "🇫🇷" },
  ]

  const featuredMatches = [
    {
      id: 1,
      homeTeam: "PSG",
      awayTeam: "Real Madrid",
      date: "2025-08-15",
      time: "21:00",
      stadium: "Parc des Princes",
      competition: "Champions League",
      minPrice: 45,
      maxPrice: 350,
      availability: "Forte demande",
      availabilityColor: "#EF4444",
      ticketsLeft: 234,
      category: "champions",
      featured: true,
    },
    {
      id: 2,
      homeTeam: "Manchester United",
      awayTeam: "Liverpool FC",
      date: "2025-08-10",
      time: "17:30",
      stadium: "Old Trafford",
      competition: "Premier League",
      minPrice: 65,
      maxPrice: 280,
      availability: "Disponible",
      availabilityColor: "#10B981",
      ticketsLeft: 1250,
      category: "popular",
      featured: true,
    },
  ]

  const upcomingMatches = [
    {
      id: 3,
      homeTeam: "Barcelona",
      awayTeam: "Atletico Madrid",
      date: "2025-08-12",
      time: "20:00",
      stadium: "Camp Nou",
      competition: "La Liga",
      minPrice: 55,
      maxPrice: 220,
      availability: "Disponible",
      availabilityColor: "#10B981",
      ticketsLeft: 890,
      category: "weekend",
    },
    {
      id: 4,
      homeTeam: "Bayern Munich",
      awayTeam: "Borussia Dortmund",
      date: "2025-08-14",
      time: "18:30",
      stadium: "Allianz Arena",
      competition: "Bundesliga",
      minPrice: 40,
      maxPrice: 180,
      availability: "Peu de places",
      availabilityColor: "#F59E0B",
      ticketsLeft: 45,
      category: "popular",
    },
    {
      id: 5,
      homeTeam: "France",
      awayTeam: "Espagne",
      date: "2025-08-16",
      time: "20:45",
      stadium: "Stade de France",
      competition: "Match Amical",
      minPrice: 25,
      maxPrice: 150,
      availability: "Disponible",
      availabilityColor: "#10B981",
      ticketsLeft: 2100,
      category: "national",
    },
  ]

  const toggleFavorite = (matchId: string) => {
    setFavorites((prev) => (prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]))
  }

  const FeaturedMatchCard = ({ match }: { match: any }) => (
    <TouchableOpacity style={styles.featuredCard}>
      <View style={styles.featuredBadge}>
        {/* <Text style={styles.featuredBadgeText}> À LA UNE</Text> */}
      </View>

      <View style={styles.matchInfo}>
        <View style={styles.teamsContainer}>
          <View style={styles.teamInfo}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.homeTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.homeTeam}</Text>
          </View>

          <View style={styles.vsContainer}>
            <Text style={styles.vsText}>VS</Text>
            <Text style={styles.matchDateTime}>
              {new Date(match.date).toLocaleDateString("fr-FR")} • {match.time}
            </Text>
          </View>

          <View style={styles.teamInfo}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.awayTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.awayTeam}</Text>
          </View>
        </View>

        <View style={styles.matchDetails}>
          <Text style={styles.competition}>{match.competition}</Text>
          <Text style={styles.stadium}>📍 {match.stadium}</Text>
        </View>

        <View style={styles.ticketInfo}>
          <View style={styles.priceRange}>
            <Text style={styles.priceLabel}>À partir de</Text>
            <Text style={styles.price}>
              {match.minPrice}€ - {match.maxPrice}€
            </Text>
          </View>

          <View style={styles.availability}>
            <View style={[styles.availabilityDot, { backgroundColor: match.availabilityColor }]} />
            <Text style={[styles.availabilityText, { color: match.availabilityColor }]}>{match.availability}</Text>
          </View>
        </View>

        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.favoriteButton} onPress={() => toggleFavorite(match.id.toString())}>
            <Text style={[styles.favoriteIcon, favorites.includes(match.id.toString()) && styles.favoriteActive]}>
              ♡
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Acheter des billets</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  )

  const MatchCard = ({ match }: { match: any }) => (
    <TouchableOpacity style={styles.matchCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.competition}>{match.competition}</Text>
        <TouchableOpacity onPress={() => toggleFavorite(match.id.toString())}>
          <Text style={[styles.favoriteIcon, favorites.includes(match.id.toString()) && styles.favoriteActive]}>♡</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.teamsRow}>
        <View style={styles.teamCompact}>
          <View style={styles.teamLogoSmall}>
            <Text style={styles.teamLogoTextSmall}>{match.homeTeam.charAt(0)}</Text>
          </View>
          <Text style={styles.teamNameCompact}>{match.homeTeam}</Text>
        </View>

        <View style={styles.matchCenter}>
          <Text style={styles.vsTextSmall}>VS</Text>
          <Text style={styles.matchTime}>{match.time}</Text>
        </View>

        <View style={styles.teamCompact}>
          <View style={styles.teamLogoSmall}>
            <Text style={styles.teamLogoTextSmall}>{match.awayTeam.charAt(0)}</Text>
          </View>
          <Text style={styles.teamNameCompact}>{match.awayTeam}</Text>
        </View>
      </View>

      <View style={styles.matchMeta}>
        <Text style={styles.matchDate}>{new Date(match.date).toLocaleDateString("fr-FR")}</Text>
        <Text style={styles.stadium}>📍 {match.stadium}</Text>
      </View>

      <View style={styles.ticketFooter}>
        <View style={styles.priceInfo}>
          <Text style={styles.priceFrom}>À partir de {match.minPrice}€</Text>
          <View style={styles.availability}>
            <View style={[styles.availabilityDot, { backgroundColor: match.availabilityColor }]} />
            <Text style={[styles.availabilityText, { color: match.availabilityColor }]}>
              {match.ticketsLeft} places
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.buyButtonSmall}>
          <Text style={styles.buyButtonTextSmall}>Billets</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>⚽ FootGoal</Text>
          <Text style={styles.headerSubtitle}> Trouvez vos billets pour les meilleurs matchs</Text>
        </View>

        
        {/* Categories
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          <View style={styles.categories}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryButton, selectedCategory === category.id && styles.activeCategoryButton]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={[styles.categoryText, selectedCategory === category.id && styles.activeCategoryText]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView> */}

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Featured Matches */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}> Matchs à la Une</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.featuredContainer}>
                {featuredMatches.map((match) => (
                  <FeaturedMatchCard key={match.id} match={match} />
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Upcoming Matches */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📅 Prochains Matchs</Text>
            {upcomingMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </View>

          <View style={styles.bottomPadding} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    backgroundColor: "#07295fff",
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#CBD5E1",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#1E293B",
  },
  filterButton: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterIcon: {
    fontSize: 20,
  },
  categoriesContainer: {
    paddingVertical: 8,
  },
  categories: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activeCategoryButton: {
    backgroundColor: "#3B82F6",
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748B",
  },
  activeCategoryText: {
    color: "white",
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  featuredContainer: {
    flexDirection: "row",
    gap: 16,
  },
  featuredCard: {
    width: 320,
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
  featuredBadge: {
    position: "absolute",
    top: -8,
    left: 20,
    backgroundColor: "#F59E0B",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  featuredBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "white",
  },
  matchInfo: {
    marginTop: 12,
  },
  teamsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  teamInfo: {
    alignItems: "center",
    flex: 1,
  },
  teamLogo: {
    width: 48,
    height: 48,
    backgroundColor: "#3B82F6",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  teamLogoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  teamName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
    textAlign: "center",
  },
  vsContainer: {
    alignItems: "center",
    paddingHorizontal: 16,
  },
  vsText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#64748B",
    marginBottom: 4,
  },
  matchDateTime: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
  },
  matchDetails: {
    alignItems: "center",
    marginBottom: 16,
  },
  competition: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3B82F6",
    marginBottom: 4,
  },
  stadium: {
    fontSize: 14,
    color: "#64748B",
  },
  ticketInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  priceRange: {
    alignItems: "flex-start",
  },
  priceLabel: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 2,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
  },
  availability: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  availabilityText: {
    fontSize: 14,
    fontWeight: "600",
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  favoriteButton: {
    padding: 8,
  },
  favoriteIcon: {
    fontSize: 24,
    color: "#CBD5E1",
  },
  favoriteActive: {
    color: "#EF4444",
  },
  buyButton: {
    flex: 1,
    backgroundColor: "#10B981",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  matchCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  teamsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  teamCompact: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 8,
  },
  teamLogoSmall: {
    width: 32,
    height: 32,
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  teamLogoTextSmall: {
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  teamNameCompact: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
    flex: 1,
  },
  matchCenter: {
    alignItems: "center",
    paddingHorizontal: 16,
  },
  vsTextSmall: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#64748B",
  },
  matchTime: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 2,
  },
  matchMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  matchDate: {
    fontSize: 14,
    color: "#64748B",
  },
  ticketFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceInfo: {
    flex: 1,
  },
  priceFrom: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  buyButtonSmall: {
    backgroundColor: "#10B981",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buyButtonTextSmall: {
    fontSize: 14,
    fontWeight: "600",
    color: "white",
  },
  bottomPadding: {
    height: 20,
  },
})

export default TicketingHome
