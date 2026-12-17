import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Accueil from '../screens/Accueil';
import Profil from '../screens/Profil';
import EcranProfil from '../screens/EcranProfil';
import Inscription from '../screens/Inscription';
import ApiFetch from '../screens/ApiFetch';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Accueil"
        component={Accueil}
        options={{ title: 'Accueil' }}
      />
      <Tab.Screen
        name="EcranProfil"
        component={EcranProfil}
        options={{ title: 'EcranProfil' }}
      />
      <Tab.Screen
        name="Profil"
        component={Profil}
        options={{ title: 'Profil' }}
      />
      <Tab.Screen
        name="Inscription"
        component={Inscription}
        options={{ title: 'Inscription' }}
      />
      <Tab.Screen
        name="ApiFetch"
        component={ApiFetch}
        options={{ title: 'ApiFetch' }}
      />
    </Tab.Navigator>
  );
}