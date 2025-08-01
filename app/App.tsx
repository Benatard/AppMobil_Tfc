import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        {/* Carte Ticket */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tribune Stade</Text>
          <Text style={styles.subtitle}>Sièges numérotés</Text>
          <Text style={styles.sectionText}>Section : Sillas de Pista</Text>
          <Text style={styles.ticketCount}>37 Dispo / 57 </Text>
        </View>
        <View style={styles.paymentCard}>
         
        </View>

          <View style={styles.card2}>
                  
        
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
                    <Text style={styles.price}>50 $</Text>
        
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
                        <Text style={styles.buyButtonText}>Place VIP</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>PAYER 937 €</Text>
          </TouchableOpacity>
                  </View>
                </View>
        

      
        

      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
  },
  sectionText: {
    fontSize: 15,
    marginTop: 8,
    color: '#333',
  },
  ticketCount: {
    position: 'absolute',
    top: 16,
    right: 16,
    fontSize: 18,
    color: '#06B6D4',
    fontWeight: '700',
  },
  deliveryType: {
    marginTop: 12,
    fontSize: 16,
  },
  deliveryDate: {
    marginTop: 8,
    fontWeight: '600',
  },
  deliveryInfo: {
    fontSize: 13,
    color: '#555',
  },
  paymentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    gap: 12,
  },
  pricingLabel: {
    fontSize: 14,
    color: '#444',
  },
  bold: {
    fontWeight: 'bold',
  },
  ticketDetail: {
    fontSize: 15,
    marginVertical: 4,
  },
  subtotal: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalPrice: {
    color: '#000',
    fontSize: 16,
  },
  payButton: {
    backgroundColor: '#5B21B6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  payButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  orText: {
    textAlign: 'center',
    color: '#666',
    marginVertical: 6,
  },
  offerBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#eee',
    borderRadius: 10,
    padding: 12,
  },
  offerText: {
    color: '#333',
    fontWeight: '600',
  },
  disabledOffer: {
    color: '#aaa',
  },
   card2: {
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
  subtitle2: {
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
    backgroundColor: '#e6aa05ff',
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

export default App;
