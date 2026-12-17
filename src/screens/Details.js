import { StyleSheet, Text, View, } from 'react-native';

export default function Details({ route }) {
  const produit = route.params?.produit;

  if (!produit) {
    return (
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>Aucun produit sélectionné</Text>
        <Text>Reviens à l'accueil et choisis un produit dans la liste.</Text>
      </View>
    );
  }

  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.title}>{produit.nom}</Text>
      <Text style={styles.valeur}>Prix : {produit.prix} €</Text>
      <Text style={styles.description}>{produit.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'blue',
    textAlign: 'center',
  },
  valeur: {
    fontSize: 24,
  },
  description: {
    marginTop: 12,
    fontSize: 16,
    textAlign: 'center',
  },
});
