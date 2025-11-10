// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MenuProvider } from './data/menuData';
import 'react-native-get-random-values';
import HomeScreen from './screens/HomeScreen';
import ChefScreen from './screens/ChefScreen';
import FilterScreen from './screens/FilterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <MenuProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Menu' }} />
          <Stack.Screen name="Chef" component={ChefScreen} options={{ title: 'Chef: Manage Menu' }} />
          <Stack.Screen name="Filter" component={FilterScreen} options={{ title: 'Filter by Course' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuProvider>
  );
}
