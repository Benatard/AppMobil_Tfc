"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

const PaymentForm = () => {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [saveCard, setSaveCard] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    country: "Congo-Kinshasa",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const PaymentMethodButton = ({
    method,
    icon,
    title,
    isSelected,
    onPress,
  }: {
    method: string
    icon: string
    title: string
    isSelected: boolean
    onPress: () => void
  }) => (
    <TouchableOpacity
      style={[styles.paymentMethodButton, isSelected && styles.paymentMethodButtonSelected]}
      onPress={onPress}
    >
      <View style={styles.paymentMethodContent}>
        <View style={[styles.paymentMethodIcon, method === "paypal" && styles.paypalIcon]}>
          <Text style={[styles.paymentMethodIconText, isSelected && styles.paymentMethodIconTextSelected]}>{icon}</Text>
        </View>
        <Text style={[styles.paymentMethodTitle, isSelected && styles.paymentMethodTitleSelected]}>{title}</Text>
      </View>
    </TouchableOpacity>
  )

  const CheckBox = ({ checked, onPress }: { checked: boolean; onPress: () => void }) => (
    <TouchableOpacity style={styles.checkbox} onPress={onPress}>
      <View style={[styles.checkboxInner, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkboxCheck}>✓</Text>}
      </View>
    </TouchableOpacity>
  )

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerIcons}>
              <View style={styles.greenDot} />
              <View style={styles.cardLogos}>
                <View style={styles.cardLogo}>
                  <Text style={styles.cardLogoText}>VISA</Text>
                </View>
                <View style={styles.cardLogo}>
                  <Text style={styles.cardLogoText}>MC</Text>
                </View>
                <View style={styles.cardLogo}>
                  <Text style={styles.cardLogoText}>AMEX</Text>
                </View>
              </View>
            </View>
            <Text style={styles.title}>Ajouter un nouveau mode de paiement</Text>
          </View>

          {/* Payment Method Selection */}
          <View style={styles.paymentMethods}>
            <PaymentMethodButton
              method="card"
              icon="💳"
              title="Carte bancaire"
              isSelected={paymentMethod === "card"}
              onPress={() => setPaymentMethod("card")}
            />
            <PaymentMethodButton
              method="paypal"
              icon="P"
              title="PayPal"
              isSelected={paymentMethod === "paypal"}
              onPress={() => setPaymentMethod("paypal")}
            />
          </View>

          {paymentMethod === "card" ? (
            <View style={styles.formContainer}>
              {/* Card Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Numéro de carte</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="1234 1234 1234 1234"
                    placeholderTextColor="#9CA3AF"
                    value={formData.cardNumber}
                    onChangeText={(value) => handleInputChange("cardNumber", value)}
                    keyboardType="numeric"
                  />
                  <View style={styles.inputIcon}>
                    <Text style={styles.visaText}>VISA</Text>
                  </View>
                </View>
              </View>

              {/* Expiration Date */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Date d'expiration</Text>
                <TextInput
                  style={styles.input}
                  placeholder="MM / AA"
                  placeholderTextColor="#9CA3AF"
                  value={formData.expiry}
                  onChangeText={(value) => handleInputChange("expiry", value)}
                  keyboardType="numeric"
                />
              </View>

              {/* Security Code */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Code de sécurité</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="CVC"
                    placeholderTextColor="#9CA3AF"
                    value={formData.cvc}
                    onChangeText={(value) => handleInputChange("cvc", value)}
                    keyboardType="numeric"
                    maxLength={3}
                  />
                  <View style={styles.inputIcon}>
                    <Text style={styles.cvcText}>💳 123</Text>
                  </View>
                </View>
              </View>

              {/* Country */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Pays</Text>
                <TouchableOpacity style={styles.selectContainer}>
                  <Text style={styles.selectText}>{formData.country}</Text>
                  <Text style={styles.selectArrow}>▼</Text>
                </TouchableOpacity>
              </View>

              {/* Save Card Checkbox */}
              <View style={styles.checkboxContainer}>
                <CheckBox checked={saveCard} onPress={() => setSaveCard(!saveCard)} />
                <Text style={styles.checkboxLabel}>Enregistrer les détails de la carte</Text>
              </View>
            </View>
          ) : (
            <View style={styles.paypalContainer}>
              <View style={styles.paypalIcon}>
                <Text style={styles.paypalIconText}>P</Text>
              </View>
              <Text style={styles.paypalText}>Vous serez redirigé vers PayPal pour finaliser votre paiement</Text>
            </View>
          )}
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
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  greenDot: {
    width: 12,
    height: 12,
    backgroundColor: "#10B981",
    borderRadius: 6,
  },
  cardLogos: {
    flexDirection: "row",
    gap: 4,
  },
  cardLogo: {
    backgroundColor: "#1E40AF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  cardLogoText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    color: "#374151",
    textAlign: "center",
  },
  paymentMethods: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  paymentMethodButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    backgroundColor: "white",
  },
  paymentMethodButtonSelected: {
    borderColor: "#3B82F6",
    backgroundColor: "#EFF6FF",
  },
  paymentMethodContent: {
    alignItems: "center",
    gap: 8,
  },
  paymentMethodIcon: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  paypalIcon: {
    backgroundColor: "#1E40AF",
    borderRadius: 12,
  },
  paymentMethodIconText: {
    fontSize: 16,
    color: "#6B7280",
  },
  paymentMethodIconTextSelected: {
    color: "#3B82F6",
  },
  paymentMethodTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  paymentMethodTitleSelected: {
    color: "#3B82F6",
  },
  formContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  inputContainer: {
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: "white",
    color: "#111827",
  },
  inputIcon: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: -10 }],
  },
  visaText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1E40AF",
  },
  cvcText: {
    fontSize: 12,
    color: "#6B7280",
  },
  selectContainer: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
  },
  selectText: {
    fontSize: 16,
    color: "#111827",
  },
  selectArrow: {
    fontSize: 12,
    color: "#6B7280",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
  },
  checkboxInner: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#10B981",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#10B981",
  },
  checkboxCheck: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  checkboxLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
    flex: 1,
  },
  paypalContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    gap: 16,
  },
  
  paypalIconText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  paypalText: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
  },
})

export default PaymentForm
