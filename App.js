import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaPetsScreen from './screens/ListaPetsScreen';
import DetalhesPetScreen from './screens/DetalhesPetScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ListaPets">
        <Stack.Screen 
          name="ListaPets" 
          component={ListaPetsScreen} 
          options={{ title: 'Pets para Adoção' }}
        />
        <Stack.Screen 
          name="DetalhesPet" 
          component={DetalhesPetScreen} 
          options={{ title: 'Detalhes do Pet' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

