import { ActivityIndicator, StyleSheet, View, Text, Button } from 'react-native';
import { useEffect, useState } from 'react';

export default function ApiFetch() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUsers = null ;
    useEffect(() => {
        fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                console.log('Response status:', response.status);
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }
                const data = await response.json();
                console.log('Données reçues :', data);
                console.log('Premier utilisateur :', data[0]);
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#0000ff" />
            <Text>{error ? `Error: ${error}` : 'Loading...'}</Text>
            {error && <Button error title="Retry" onPress={() => {
                setLoading(true);
                setError(null);
                fetchUsers(); }} />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});