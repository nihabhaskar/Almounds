import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";

const Stack = createStackNavigator();

export default function AlmoundsNavigator() {
    return (
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="ForgotPassword"
          screenOptions={{
              headerShown: false
          }}>
          <Stack.Screen
              name="ForgotPassword"
              component={ForgotPassword}
          />
        </Stack.Navigator>
    </NavigationContainer>
  );
} 