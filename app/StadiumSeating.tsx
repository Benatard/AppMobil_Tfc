"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const StadiumSeating = () => {
  const [selectedSection, setSelectedSection] = useState("310")

  // Generate seat sections
  const generateSections = () => {
    const sections = []
    // Top sections
    for (let i = 334; i >= 301; i--) {
      sections.push({ id: i.toString(), position: "top" })
    }
    // Right sections
    for (let i = 305; i <= 315; i++) {
      sections.push({ id: i.toString(), position: "right" })
    }
    // Bottom sections
    for (let i = 321; i >= 316; i--) {
      sections.push({ id: i.toString(), position: "bottom" })
    }
    // Left sections
    for (let i = 225; i <= 235; i++) {
      sections.push({ id: i.toString(), position: "left" })
    }
    return sections
  }

  const SeatSection = ({ section }: { section: any }) => (
    <TouchableOpacity
      style={[styles.seatSection, selectedSection === section.id && styles.selectedSeatSection]}
      onPress={() => setSelectedSection(section.id)}
    >
      <Text style={[styles.seatSectionText, selectedSection === section.id && styles.selectedSeatSectionText]}>
        {section.id}
      </Text>
    </TouchableOpacity>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.stadiumContainer}>
            {/* Stadium Layout */}
            <View style={styles.stadium}>
              {/* Top sections */}
              <View style={styles.topSections}>
                {[334, 335, 336, 301, 302, 303, 304].map((num) => (
                  <SeatSection key={num} section={{ id: num.toString() }} />
                ))}
              </View>

              {/* Middle sections */}
              <View style={styles.middleSections}>
                <View style={styles.leftMiddle}>
                  {[333, 332, 331, 330, 329, 328, 327, 326, 325, 324, 323, 322].map((num) => (
                    <SeatSection key={num} section={{ id: num.toString() }} />
                  ))}
                </View>

                {/* Rugby Field */}
                <View style={styles.rugbyField}>
                  <View style={styles.fieldLines}>
                    <View style={styles.goalLine} />
                    <View style={styles.twentyTwoLine} />
                    <View style={styles.tenMeterLine} />
                    <View style={styles.halfwayLine} />
                    <View style={styles.tenMeterLine} />
                    <View style={styles.twentyTwoLine} />
                    <View style={styles.goalLine} />
                  </View>
                  <Text style={styles.fieldText}>22</Text>
                  <Text style={styles.fieldText}>10</Text>
                  <Text style={styles.fieldText}>50</Text>
                  <Text style={styles.fieldText}>10</Text>
                  <Text style={styles.fieldText}>22</Text>
                </View>

                <View style={styles.rightMiddle}>
                  {[305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315].map((num) => (
                    <SeatSection key={num} section={{ id: num.toString() }} />
                  ))}
                </View>
              </View>

              {/* Bottom sections */}
              <View style={styles.bottomSections}>
                {[321, 320, 319, 318, 317, 316].map((num) => (
                  <SeatSection key={num} section={{ id: num.toString() }} />
                ))}
              </View>
            </View>

            <View style={styles.stadiumInfo}>
              <Text style={styles.stadiumName}>DHL Stadium</Text>
              <TouchableOpacity style={styles.fullscreenButton}>
                <Text style={styles.fullscreenIcon}>⛶</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContent: {
    padding: 20,
  },
  stadiumContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  stadium: {
    alignItems: "center",
    marginBottom: 20,
  },
  topSections: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 10,
  },
  middleSections: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  leftMiddle: {
    flexDirection: "column",
    marginRight: 10,
  },
  rightMiddle: {
    flexDirection: "column",
    marginLeft: 10,
  },
  bottomSections: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  rugbyField: {
    width: 200,
    height: 120,
    backgroundColor: "#22C55E",
    borderRadius: 8,
    position: "relative",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 10,
  },
  fieldLines: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalLine: {
    width: 2,
    height: "100%",
    backgroundColor: "white",
  },
  twentyTwoLine: {
    width: 1,
    height: "80%",
    backgroundColor: "white",
  },
  tenMeterLine: {
    width: 1,
    height: "60%",
    backgroundColor: "white",
  },
  halfwayLine: {
    width: 2,
    height: "100%",
    backgroundColor: "white",
  },
  fieldText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  seatSection: {
    width: 40,
    height: 30,
    backgroundColor: "#F3F4F6",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    margin: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  selectedSeatSection: {
    backgroundColor: "#EC4899",
  },
  seatSectionText: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
  },
  selectedSeatSectionText: {
    color: "white",
  },
  stadiumInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stadiumName: {
    fontSize: 24,
    fontWeight: "600",
    color: "#374151",
  },
  fullscreenButton: {
    padding: 8,
  },
  fullscreenIcon: {
    fontSize: 20,
    color: "#6B7280",
  },
})

export default StadiumSeating
