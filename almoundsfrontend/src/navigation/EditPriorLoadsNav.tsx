import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import EditLoad from '../pages/EditLoad';
import EditPriorLoads from '../pages/EditPriorLoads';

export default function EditPriorLoadsNav() {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName="Edit Prior Loads">
            <Stack.Screen name="Edit Prior Loads" component={EditPriorLoads}/>
            <Stack.Screen name="Edit Load" component={EditLoad}/>
        </Stack.Navigator>
    );
}