import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import IngredientScreen from '../screens/IngredientScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Party Menu" component={HomeScreen} />
        <Stack.Screen name="Ingredients" component={IngredientScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
