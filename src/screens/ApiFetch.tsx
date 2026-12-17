import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View, Pressable, } from 'react-native';
import axios from 'axios';
import { useFavoris } from '../context/FavorisContext';

export interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: {
        name: string;
    };
}

export default function ApiFetch() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { favoris, toggleFavori } = useFavoris();

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
            console.log('Response status:', response.status);

            const data = response.data;
            console.log('Données reçues :', data);
            console.log('Premier utilisateur :', data[0]);

            setUsers(data);
        } catch (err) {
            console.error('Erreur lors du chargement :', err);
            setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return (
        <View style={styles.container}>
            <Text style={styles.favorisCount}>Favoris : {favoris.length}</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : error ? (
                <View style={styles.message}>
                    <Text style={styles.error}>Erreur : {error}</Text>
                    <Button title="Réessayer" onPress={fetchUsers} />
                </View>
            ) : (
            <FlatList
                style={styles.list}
                data={users}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => {
                    const estFavori = favoris.includes(item.id);

                    return (
                        <View style={styles.user}>
                            <View style={styles.userInfo}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text>{item.email}</Text>
                            </View>

                            <Pressable
                                onPress={() => toggleFavori(item.id)}
                                accessibilityRole="button"
                                accessibilityLabel={estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                                hitSlop={8}
                            >
                                <Text style={styles.star}>{estFavori ? '★' : '☆'}</Text>
                            </Pressable>
                        </View>
                    );
                }}
            />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    list: {
        width: '100%',
    },
    favorisCount: {
        padding: 16,
        fontWeight: 'bold',
    },
    user: {
        padding: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userInfo: {
        flex: 1,
    },
    name: {
        fontWeight: 'bold',
    },
    star: {
        fontSize: 28,
        paddingHorizontal: 12,
    },
    message: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        gap: 12,
    },
    error: {
        color: 'red',
        textAlign: 'center',
    },
});