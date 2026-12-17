import { Text, View, StyleSheet, Image, Button} from 'react-native';

export default function Profil() {
  return (
    <View style={{ flex: 1, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center'}}>
        <View style={{ borderWidth: 3, borderColor: 'black', padding: 10}}>
            <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.imageRonde}/>
            <Text style={{ fontWeight:'bold', alignSelf: 'center'}}>Muhammed</Text>
            <Text style={{ color:'gray', alignSelf: 'center'}}>Mastère AI/BD</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'center'}}>
                <Button title="Appeler"/>
                <Button title="Message"/>
                <Button title="Suivre"/>
            </View>
        </View>
    </View> 
  );
}

const styles = StyleSheet.create({
    imageRonde: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignSelf: 'center',
    },
});