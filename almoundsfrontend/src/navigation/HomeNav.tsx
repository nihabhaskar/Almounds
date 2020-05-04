import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoadInfo from '../pages/LoadInfo';
import EmptyCell from '../pages/EmptyCell';
import Home from '../pages/Home';


export default function HomeNav() {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={Home}/>
            <Stack.Screen name="Load Info" component={LoadInfo}/>
            <Stack.Screen name="Empty Cell" component={EmptyCell}/>
        </Stack.Navigator>
    );
}