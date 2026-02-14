import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import Filme from './Categorias/Filme.jsx';
import Serie from './Categorias/Serie.jsx';
import Anime from './Categorias/Anime.jsx';
import Animacao from './Categorias/Animacao.jsx';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#222',
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Filmes') {
            iconName = focused ? 'recording' : 'recording-outline';
          } else if (route.name === 'Séries') {
            iconName = focused ? 'happy' : 'happy-outline';
          } else if (route.name === 'Animes') {
            iconName = focused ? 'flame' : 'flame-outline';
          } else if (route.name === 'Animações') {
            iconName = focused ? 'star' : 'star-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Filmes" component={Filme} />
      <Tab.Screen name="Séries" component={Serie} />
      <Tab.Screen name="Animes" component={Anime} />
      <Tab.Screen name="Animações" component={Animacao} />
    </Tab.Navigator>
  );
}

// Navegação principal com Stack
export default function App() {
  return (
    <NavigationContainer style={styles.container}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Tab.Screen name="Filmes" component={Filme} />
        <Tab.Screen name="Séries" component={Serie} />
        <Tab.Screen name="Animes" component={Anime} />
        <Tab.Screen name="Animação" component={Animacao} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'red',
        flex: 1,
    },
    titulo: {
        color: '#FFF',
        fontSize: 60,
        fontWeight: '900',
        textAlign: 'center',
    },
    img: {
        width: 380,
        height: 380,
        resizeMode: 'contain',
        borderRadius: 250,
    },
})
