import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const TicketCard = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <View style={styles.card}>
          {/* Titre principal */}
          <View style={styles.header}>
            <Text style={styles.title}>Sillas de Pista</Text>
            <Text style={styles.subtitle}>• Section Sillas de Pista</Text>
            <Text style={styles.eticket}>🖥️ E-ticket</Text>
          </View>

          {/* Infos places */}
          <Text style={styles.details}>
            Numéros de siège fixes · Debout uniquement · Assis ensemble · Vue dégagée
          </Text>

          {/* Vendeur */}
          <View style={styles.sellerRow}>
            <Text style={styles.sellerIcon}>🟪</Text>
            <Text style={styles.seller}>Vendeur de confiance</Text>
            <Text style={styles.rating}>⭐ 4.41 (17)</Text>
          </View>

          {/* Labels prix */}
          <View style={styles.labels}>
            <Text style={styles.redLabel}>Prix le plus bas de cette catégorie</Text>
            <Text style={styles.purpleLabel}>Meilleur prix</Text>
          </View>

          {/* Prix et compteur */}
          <View style={styles.footer}>
            <Text style={styles.priceLabel}>Chaque (Incl. Tous les frais):</Text>
            <Text style={styles.price}>536 €</Text>

            <View style={styles.counterRow}>
              <TouchableOpacity style={styles.counterBtn}>
                <Text style={styles.counterText}>-</Text>
              </TouchableOpacity>
              <View style={styles.quantityBox}>
                <Text style={styles.counterText}>2</Text>
              </View>
              <TouchableOpacity style={styles.counterBtn}>
                <Text style={styles.counterText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.buyButton}>
                <Text style={styles.buyButtonText}>Acheter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#073695ff',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 4,
    gap: 12,
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  eticket: {
    fontSize: 13,
    color: '#4B5563',
  },
  details: {
    fontSize: 14,
    color: '#444',
    marginVertical: 6,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sellerIcon: {
    fontSize: 18,
  },
  seller: {
    fontSize: 14,
    fontWeight: '500',
  },
  rating: {
    fontSize: 14,
    color: '#10B981',
  },
  labels: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginVertical: 6,
  },
  redLabel: {
    backgroundColor: '#FEE2E2',
    color: '#B91C1C',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 12,
  },
  purpleLabel: {
    backgroundColor: '#EDE9FE',
    color: '#6D28D9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 12,
  },
  footer: {
    marginTop: 10,
  },
  priceLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    marginVertical: 6,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counterBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  quantityBox: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  counterText: {
    fontSize: 16,
    fontWeight: '500',
  },
  buyButton: {
    backgroundColor: '#10B981',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginLeft: 'auto',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default TicketCard;
