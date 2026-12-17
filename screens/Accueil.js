import Compteur from '../../components/Compteur';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Accueil({ navigation }) {
  const [valeur, setValeur] = useState(0);
  const [tempsEcoule, setTempsEcoule] = useState(0);

  const produits = [
    {
      id: '1',
      nom: 'Clavier',
      prix: 49.99,
      description: 'Clavier confortable pour le travail et les jeux.',
    },
    {
      id: '2',
      nom: 'Souris',
      prix: 24.5,
      description: 'Souris sans fil avec un capteur précis.',
    },
    {
      id: '3',
      nom: 'Écran',
      prix: 179.99,
      description: 'Écran 24 pouces avec une image nette.',
    },
    {
      id: '4',
      nom: 'Casque',
      prix: 59.9,
      description: 'Casque audio avec microphone intégré.',
    },
    {
      id: '5',
      nom: 'Webcam',
      prix: 39.99,
      description: 'Webcam HD pour les appels vidéo.',
    },
  ];

  useEffect(() => {
    const intervalle = setInterval(() => {
      setTempsEcoule((tempsPrecedent) => tempsPrecedent + 1);
    }, 1000);

    return () => clearInterval(intervalle);
  }, []);

  return (
    <View style={styles.accueilScreen}>
      <StatusBar style="auto" />

      <FlatList
        data={produits}
        keyExtractor={(produit) => produit.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.ligneProduit}
            onPress={() => navigation.navigate('Details', { produit: item })}
          >
            <Text style={styles.nomProduit}>{item.nom}</Text>
            <Text>{item.prix} €</Text>
          </Pressable>
        )}
        ListHeaderComponent={
          <View style={styles.accueilHeader}>
            <Text style={styles.title}>Bonjour je m'appelle Muhammed</Text>
            <Text>Mastère AI/BD</Text>

            <Button
              title="Aller aux détails"
              onPress={() => navigation.navigate('Details')}
            />

            <Text style={styles.valeur}>
              Temps écoulé : {tempsEcoule} secondes
            </Text>

            <Text style={styles.sousTitre}>Premier compteur useState</Text>
            <Text style={styles.valeur}>{valeur}</Text>
            {valeur >= 10 && <Text style={styles.bravo}>Bravo !</Text>}
            <Button title="+1" onPress={() => setValeur(valeur + 1)} />
            <Button title="-1" onPress={() => setValeur(valeur > 0 ? valeur - 1 : 0)}/>
            <Button title="Reset" onPress={() => setValeur(0)} />

            <Compteur titre="Pommes" pas={1} />
            <Compteur titre="Oranges" pas={5} />
            <Compteur titre="Bananes" pas={10} />

            <Text style={styles.sousTitre}>Produits</Text>
          </View>
        }
        contentContainerStyle={styles.listeContenu}
      />
    </View>
  );
}

const styles = StyleSheet.create({
    accueilScreen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  accueilHeader: {
    alignItems: 'center',
    paddingTop: 20,
  },
  listeContenu: {
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'blue',
    textAlign: 'center',
  },
  sousTitre: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  valeur: {
    fontSize: 24,
  },
  bravo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
  },
  ligneProduit: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#999',
    padding: 14,
    marginHorizontal: 16,
    marginTop: 8,
  },
  nomProduit: {
    fontWeight: 'bold',
  },
});