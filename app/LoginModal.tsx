"use client"

import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native"

interface LoginModalProps {
  visible: boolean
  onClose: () => void
}

const LoginModal = () => {
  return (

      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Close Button */}
         

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Bonjour !</Text>
            <Text style={styles.subtitle}>
              Pour des raisons de vérification et de sécurité, tous les utilisateurs doivent se connecter par le biais
              d'un compte sur les réseaux sociaux ou s'inscrire par e-mail !
            </Text>
          </View>

          {/* Login Options */}
          <View style={styles.loginOptions}>
            {/* Google Login */}
            <TouchableOpacity style={styles.googleButton}>
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleButtonText}>Se connecter avec Google</Text>
            </TouchableOpacity>

            {/* Facebook Login */}
            <TouchableOpacity style={styles.facebookButton}>
              <Text style={styles.facebookButtonText}>Se connecter avec Facebook</Text>
            </TouchableOpacity>

            {/* Email Option */}
            <TouchableOpacity style={styles.emailButton}>
              <Text style={styles.emailButtonText}>Ou connectez-vous par e-mail</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Actions */}
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.signupButton}>
              <Text style={styles.signupButtonText}>S'inscrire</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Connexion</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modal: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    
  },
  closeButtonText: {
    fontSize: 20,
    color: "#050e22ff",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
  loginOptions: {
    gap: 16,
    marginBottom: 32,
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    backgroundColor: "white",
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4285F4",
    marginRight: 12,
  },
  googleButtonText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
  facebookButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: "#1877F2",
    borderRadius: 8,
    alignItems: "center",
  },
  facebookButtonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
  emailButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    alignItems: "center",
  },
  emailButtonText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
  bottomActions: {
    flexDirection: "row",
    gap: 12,
  },
  signupButton: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: "#10B981",
    borderRadius: 8,
    alignItems: "center",
  },
  signupButtonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
  loginButton: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    alignItems: "center",
  },
  loginButtonText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "600",
  },
})

export default LoginModal
