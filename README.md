1. Quelle différence y a-t-il entre une prop et un state ?
> Une prop est une valeur passée à un composant depuis son parent, tandis qu'un state est une valeur gérée à l'intérieur du composant lui-même.
2. Que se passe-t-il si on oublie le tableau de dépendances de useEffect ?
> Le hook useEffect sera exécuté à chaque rendu du composant, ce qui peut entraîner des performances dégradées ou des effets indésirables.
3. Pourquoi utilise-t-on View et Text au lieu de div et p ?
> View et Text sont les composants natifs React Native pour créer des éléments d'interface utilisateur sur les plateformes mobiles, tandis que div et p sont des éléments HTML qui ne fonctionnent pas sur les appareils mobiles.

1. Pourquoi utilise-t-on FlatList plutôt que ScrollView pour une longue liste ?
> FlatList est optimisé pour les longues listes en ne rendant que les éléments visibles à l'écran, ce qui améliore les performances et réduit l'utilisation de la mémoire, contrairement à ScrollView qui rend tous les éléments en même temps.
2. Quelle est la valeur par défaut de flexDirection en React Native, et en quoi diffèret-elle du CSS web ?
> La valeur par défaut de flexDirection en React Native est 'column', ce qui signifie que les éléments sont disposés verticalement. En CSS web, la valeur par défaut est 'row', ce qui dispose les éléments horizontalement.
3. Comment un écran récupère-t-il les paramètres envoyés par l'écran précédent ?
> Un écran récupère les paramètres envoyés par l'écran précédent en utilisant la prop `route` qui contient les paramètres passés lors de la navigation.