import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Inscription() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');
  const [estErreur, setEstErreur] = useState(false);

  function validerInscription() {
    if (!nom.trim() || !email.trim() || !motDePasse.trim()) {
      setMessage('Veuillez remplir tous les champs.');
      setEstErreur(true);
      return;
    }

    setMessage(`Bienvenue, ${nom.trim()} !`);
    setEstErreur(false);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenu}
      keyboardShouldPersistTaps="handled"
    >
      <View>
        <Text style={styles.titre}>Inscription</Text>

        <TextInput
          style={styles.champ}
          placeholder="Nom"
          value={nom}
          onChangeText={setNom}
          autoCapitalize="words"
        />

        <TextInput
          style={styles.champ}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.champ}
          placeholder="Mot de passe"
          value={motDePasse}
          onChangeText={setMotDePasse}
          secureTextEntry
        />

        <Button title="Valider" onPress={validerInscription} />

        {message !== '' && (
          <Text style={[styles.message, estErreur ? styles.erreur : styles.succes]}>
            {message}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  contenu: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  champ: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 6,
    padding: 12,
    marginBottom: 16,
  },
  message: {
    marginTop: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  erreur: {
    color: 'red',
  },
  succes: {
    color: 'green',
  },
});