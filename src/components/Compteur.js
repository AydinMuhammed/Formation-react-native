import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Compteur({ titre, pas }) {
  const [valeur, setValeur] = useState(0);

  return (
    <View style={styles.compteur}>
      <Text style={styles.sousTitre}>{titre}</Text>
      <Text style={styles.valeur}>{valeur}</Text>

      <Button title={`+${pas}`} onPress={() => setValeur(valeur + pas)} />
      <Button
        title={`-${pas}`}
        onPress={() => setValeur(valeur >= pas ? valeur - pas : 0)}
      />
      <Button title="Reset" onPress={() => setValeur(0)} />
    </View>
  );
}

const styles = StyleSheet.create({
  compteur: {
    alignItems: 'center',
    marginVertical: 10,
  },
  sousTitre: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  valeur: {
    fontSize: 24,
  },
});