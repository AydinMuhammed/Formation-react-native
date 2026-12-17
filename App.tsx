import { StyleSheet, Text, View, } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { FavorisProvider } from './src/context/FavorisContext';

export default function App() {
  return (
    <FavorisProvider>
      <AppNavigator/>
    </FavorisProvider>
  );
}

const styles = StyleSheet.create({
  
});