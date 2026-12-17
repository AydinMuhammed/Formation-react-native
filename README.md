# Réponses aux questions de contrôle présentes sur les TP.

## TP 1
1. Quelle différence y a-t-il entre une prop et un state ?
> Une prop est une valeur passée à un composant depuis son parent, tandis qu'un state est une valeur gérée à l'intérieur du composant lui-même.
2. Que se passe-t-il si on oublie le tableau de dépendances de useEffect ?
> Le hook useEffect sera exécuté à chaque rendu du composant, ce qui peut entraîner des performances dégradées ou des effets indésirables.
3. Pourquoi utilise-t-on View et Text au lieu de div et p ?
> View et Text sont les composants natifs React Native pour créer des éléments d'interface utilisateur sur les plateformes mobiles, tandis que div et p sont des éléments HTML qui ne fonctionnent pas sur les appareils mobiles.

## TP 2
1. Pourquoi utilise-t-on FlatList plutôt que ScrollView pour une longue liste ?
> FlatList est optimisé pour les longues listes en ne rendant que les éléments visibles à l'écran, ce qui améliore les performances et réduit l'utilisation de la mémoire, contrairement à ScrollView qui rend tous les éléments en même temps.
2. Quelle est la valeur par défaut de flexDirection en React Native, et en quoi diffèret-elle du CSS web ?
> La valeur par défaut de flexDirection en React Native est 'column', ce qui signifie que les éléments sont disposés verticalement. En CSS web, la valeur par défaut est 'row', ce qui dispose les éléments horizontalement.
3. Comment un écran récupère-t-il les paramètres envoyés par l'écran précédent ?
> Un écran récupère les paramètres envoyés par l'écran précédent en utilisant la prop `route` qui contient les paramètres passés lors de la navigation.

## TP 3
1. Pourquoi ne peut-on pas rendre la fonction passée à useEffect directement async ?
> Parce que `useEffect` attend une fonction qui retourne soit rien, soit une fonction de nettoyage (cleanup). Une fonction `async` retourne toujours une Promise, du coup React la prendrait pour la fonction de nettoyage et tenterait de l'appeler au démontage, ce qui provoque une erreur. De plus, React ne peut pas attendre la fin de l'effet. La solution est de déclarer une fonction `async` à l'intérieur de l'effet, puis de l'appeler.
2. Quel problème résout useContext par rapport au passage de props de parent en
enfant ?
> Il évite le "prop drilling", c'est à dire que sans contexte, il faut faire descendre la valeur de parent en enfant à travers chaque niveau intermédiaire, y compris les composants qui ne l'utilisent pas. Avec `createContext` et `useContext`, n'importe quel descendant lit directement la valeur, sans props intermédiaires.
3. Pourquoi AsyncStorage ne stocke-t-il que des chaînes de caractères, et que faut-il
faire pour un tableau ?
> AsyncStorage est un stockage clé/valeur dont l'implémentation native ne conserve que des chaînes de caractères . Pour un tableau, il faut le sérialiser avec `JSON.stringify` à l'écriture (`setItem`) et le désérialiser avec `JSON.parse` à la lecture (`getItem`).
4. Quel bénéfice concret apporte TypeScript quand on utilise des données venant d'une
API ?
> Il décrit la forme attendue des données (par exemple une interface `User`) et permet à l'éditeur de détecter à la compilation les erreurs d'accès aux propriétés tel que faute de frappe, champ inexistant, mauvais type. Il apporte aussi l'autocomplétion et sécurise les refactorings.