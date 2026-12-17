import { Text, View, StyleSheet, Pressable, Image } from 'react-native';

export default function EcranProfil() {
  return (
    <View style={styles.container}>
        <View style={styles.cadre}>
            <Image source={require('../../assets/Milou-avec-un-os.webp')} style={styles.image}/>
            <Text style={styles.gras}>Nom: AYDIN</Text>
            <Text style={styles.gras}>Prénom: Muhammed</Text>
            <Text style={styles.gras}>Formation: Mastère AI/BD</Text>
            <Text style={styles.gras}>Email: toto@exemple.com</Text>
        </View>
        <Pressable style={styles.bouton} onPress={() => console.log('Contacter')}>
            <Text style={styles.gras}>Contacter</Text>
        </Pressable>
    </View>

    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'space-evenly',
  },
  gras: {
    fontWeight: 'bold',
  },
  cadre: {
    borderWidth: 3,
    borderColor: 'black',
    padding: 10,
    marginRight: 10,
    marginLeft: 10,
    
  },
  bouton: {
    borderColor: 'black',
    borderWidth: 3,
    borderRadius: 5,
    padding: 10,
    marginLeft: 110,
    marginRight: 110,
    alignItems: 'center',
  },
  image: {
    alignSelf: 'center',
    width: 300,
    height: 300,
    marginBottom: 10,
  },
});