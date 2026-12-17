import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface FavorisContextType {
    favoris: number[];
    toggleFavori: (id: number) => void;
}

const FavorisContext = createContext<FavorisContextType | null>(null);
const STORAGE_KEY = 'favoris';

export function FavorisProvider({ children }: { children: ReactNode }) {
    const [favoris, setFavoris] = useState<number[]>([]);
    const [chargementTermine, setChargementTermine] = useState(false);

    // 1. Chargement initial des favoris sauvegardés
    useEffect(() => {
        async function chargerFavoris() {
            try {
                const sauvegarde = await AsyncStorage.getItem(STORAGE_KEY);

                if (sauvegarde !== null) {
                    const favorisSauvegardes: unknown = JSON.parse(sauvegarde);

                    if (Array.isArray(favorisSauvegardes)) {
                        setFavoris(
                            favorisSauvegardes.filter(
                                (id): id is number => typeof id === 'number'
                            )
                        );
                    }
                }
            } catch (err) {
                console.error('Erreur lors du chargement des favoris :', err);
            } finally {
                setChargementTermine(true);
            }
        }

        chargerFavoris();
    }, []);

    // 2. Sauvegarde à chaque modification, uniquement après le chargement initial
    useEffect(() => {
        if (!chargementTermine) {
            return;
        }

        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favoris)).catch((err) => {
            console.error('Erreur lors de la sauvegarde des favoris :', err);
        });
    }, [favoris, chargementTermine]);

    function toggleFavori(id: number) {
        setFavoris((current) =>
            current.includes(id)
                ? current.filter((favoriId) => favoriId !== id)
                : [...current, id]
        );
    }

    const value = useMemo<FavorisContextType>(
        () => ({ favoris, toggleFavori }),
        [favoris]
    );

    return (
        <FavorisContext.Provider value={value}>
            {children}
        </FavorisContext.Provider>
    );
}

export function useFavoris(): FavorisContextType {
    const context = useContext(FavorisContext);

    if (context === null) {
        throw new Error(
            "useFavoris doit être utilisé à l'intérieur d'un FavorisProvider. " +
            'Vérifie que ton composant est bien enveloppé par <FavorisProvider>.'
        );
    }

    return context;
}