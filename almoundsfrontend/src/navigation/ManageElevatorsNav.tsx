import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ManageElevators from '../pages/ManageElevators';
import AddElevator from '../pages/AddElevator';
import EditElevator from '../pages/EditElevator';
import EditElevators from '../pages/EditElevators';

export default function ManageElevatorsNav() {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName="Manage Elevators">
            <Stack.Screen name="Manage Elevators" component={ManageElevators}/>
            <Stack.Screen name="Add Elevator" component={AddElevator}/>
            <Stack.Screen name="Edit Elevators" component={EditElevators}/>
            <Stack.Screen name="Edit Elevator" component={EditElevator}/>
        </Stack.Navigator>
    );
}