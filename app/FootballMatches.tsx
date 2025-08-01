"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const FootballMatches = () => {
  const [activeTab, setActiveTab] = useState("live")
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const liveMatches = [
    {
      id: 1,
      homeTeam: "Manchester United",
      awayTeam: "Liverpool FC",
      homeScore: 2,
      awayScore: 1,
      minute: 67,
      competition: "Premier League",
      status: "live",
      stadium: "Old Trafford",
    },
    {
      id: 2,
      homeTeam: "Real Madrid",
      awayTeam: "Barcelona",
      homeScore: 1,
      awayScore: 1,
      minute: 45,
      competition: "La Liga",
      status: "halftime",
      stadium: "Santiago Bernabéu",
    },
    {
      id: 3,
      homeTeam: "PSG",
      awayTeam: "Marseille",
      homeScore: 3,
      awayScore: 0,
      minute: 89,
      competition: "Ligue 1",
      status: "live",
      stadium: "Parc des Princes",
    },
  ]

  const upcomingMatches = [
    {
      id: 4,
      homeTeam: "Chelsea FC",
      awayTeam: "Arsenal FC",
      date: "2025-08-02",
      time: "15:00",
      competition: "Premier League",
      status: "upcoming",
      stadium: "Stamford Bridge",
    },
    {
      id: 5,
      homeTeam: "Bayern Munich",
      awayTeam: "Borussia Dortmund",
      date: "2025-08-02",
      time: "18:30",
      competition: "Bundesliga",
      status: "upcoming",
      stadium: "Allianz Arena",
    },
    {
      id: 6,
      homeTeam: "Juventus",
      awayTeam: "AC Milan",
      date: "2025-08-03",
      time: "20:45",
      competition: "Serie A",
      status: "upcoming",
      stadium: "Juventus Stadium",
    },
    {
      id: 7,
      homeTeam: "Atletico Madrid",
      awayTeam: "Valencia CF",
      date: "2025-08-03",
      time: "21:00",
      competition: "La Liga",
      status: "upcoming",
      stadium: "Wanda Metropolitano",
    },
  ]

  const LiveMatchCard = ({ match }: { match: any }) => (
    <TouchableOpacity style={styles.matchCard}>
      <View style={styles.matchHeader}>
        <View style={[styles.statusBadge, styles.liveBadge]}>
          <View style={styles.liveIndicator} />
          <Text style={styles.statusText}>{match.status === "halftime" ? "MI-TEMPS" : `${match.minute}'`}</Text>
        </View>
        <Text style={styles.competition}>{match.competition}</Text>
      </View>

      <View style={styles.matchContent}>
        <View style={styles.teamSection}>
          <View style={styles.team}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.homeTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.homeTeam}</Text>
          </View>
          <Text style={styles.score}>{match.homeScore}</Text>
        </View>

        <View style={styles.vsSection}>
          <Text style={styles.vsText}>VS</Text>
        </View>

        <View style={styles.teamSection}>
          <Text style={styles.score}>{match.awayScore}</Text>
          <View style={styles.team}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.awayTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.awayTeam}</Text>
          </View>
        </View>
      </View>

      <View style={styles.matchFooter}>
        <Text style={styles.stadium}>📍 {match.stadium}</Text>
      </View>
    </TouchableOpacity>
  )

  const UpcomingMatchCard = ({ match }: { match: any }) => (
    <TouchableOpacity style={styles.matchCard}>
      <View style={styles.matchHeader}>
        <View style={[styles.statusBadge, styles.upcomingBadge]}>
          <Text style={styles.statusText}>{match.time}</Text>
        </View>
        <Text style={styles.competition}>{match.competition}</Text>
      </View>

      <View style={styles.matchContent}>
        <View style={styles.teamSection}>
          <View style={styles.team}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.homeTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.homeTeam}</Text>
          </View>
        </View>

        <View style={styles.vsSection}>
          <Text style={styles.vsText}>VS</Text>
          <Text style={styles.matchDate}>{new Date(match.date).toLocaleDateString("fr-FR")}</Text>
        </View>

        <View style={styles.teamSection}>
          <View style={styles.team}>
            <View style={styles.teamLogo}>
              <Text style={styles.teamLogoText}>{match.awayTeam.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.awayTeam}</Text>
          </View>
        </View>
      </View>

      <View style={styles.matchFooter}>
        <Text style={styles.stadium}>📍 {match.stadium}</Text>
        <TouchableOpacity style={styles.notifyButton}>
          <Text style={styles.notifyButtonText}>🔔 Me notifier</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>⚽ Football Matches</Text>
          <Text style={styles.headerTime}>{currentTime.toLocaleTimeString("fr-FR")}</Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "live" && styles.activeTab]}
            onPress={() => setActiveTab("live")}
          >
            <View style={styles.tabContent}>
              <View style={styles.liveIndicator} />
              <Text style={[styles.tabText, activeTab === "live" && styles.activeTabText]}>En Direct</Text>
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{liveMatches.length}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === "upcoming" && styles.activeTab]}
            onPress={() => setActiveTab("upcoming")}
          >
            <View style={styles.tabContent}>
              <Text style={[styles.tabText, activeTab === "upcoming" && styles.activeTabText]}>À Venir</Text>
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{upcomingMatches.length}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Matches List */}
        <ScrollView style={styles.matchesList} showsVerticalScrollIndicator={false}>
          {activeTab === "live" ? (
            <View style={styles.matchesContainer}>
              <Text style={styles.sectionTitle}>🔴 Matchs en Direct</Text>
              {liveMatches.map((match) => (
                <LiveMatchCard key={match.id} match={match} />
              ))}
            </View>
          ) : (
            <View style={styles.matchesContainer}>
              <Text style={styles.sectionTitle}>📅 Prochains Matchs</Text>
              {upcomingMatches.map((match) => (
                <UpcomingMatchCard key={match.id} match={match} />
              ))}
            </View>
          )}

          <View style={styles.bottomPadding} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
  },
  headerTime: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "500",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    backgroundColor: "#F8FAFC",
  },
  activeTab: {
    backgroundColor: "#3B82F6",
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748B",
  },
  activeTabText: {
    color: "white",
  },
  tabBadge: {
    backgroundColor: "#EF4444",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  tabBadgeText: {
    fontSize: 12,
    color: "white",
    fontWeight: "bold",
  },
  liveIndicator: {
    width: 8,
    height: 8,
    backgroundColor: "#EF4444",
    borderRadius: 4,
  },
  matchesList: {
    flex: 1,
  },
  matchesContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  matchCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  matchHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  liveBadge: {
    backgroundColor: "#FEE2E2",
  },
  upcomingBadge: {
    backgroundColor: "#DBEAFE",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#EF4444",
  },
  competition: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
  },
  matchContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  teamSection: {
    flex: 1,
    alignItems: "center",
  },
  team: {
    alignItems: "center",
    gap: 8,
  },
  teamLogo: {
    width: 48,
    height: 48,
    backgroundColor: "#3B82F6",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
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
  score: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 8,
  },
  vsSection: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  vsText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#64748B",
  },
  matchDate: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  matchFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stadium: {
    fontSize: 14,
    color: "#64748B",
    flex: 1,
  },
  notifyButton: {
    backgroundColor: "#F59E0B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  notifyButtonText: {
    fontSize: 12,
    color: "white",
    fontWeight: "600",
  },
  bottomPadding: {
    height: 20,
  },
})

export default FootballMatches
