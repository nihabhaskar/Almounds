import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Login from "../pages/Login";
import HomePage from '../pages/HomePage';

const Stack = createStackNavigator();

export default function AlmoundsNavigator() {
    return (
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Login"
          screenOptions={{
              headerShown: false
          }}>
          <Stack.Screen
              name="Login"
              component={Login}
          />
          <Stack.Screen
              name="HomePage"
              component={HomePage}
          />
        </Stack.Navigator>
    </NavigationContainer>
  );
} 