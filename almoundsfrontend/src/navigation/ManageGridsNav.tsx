import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ManageGrids from '../pages/ManageGrids';
import AddGrid from '../pages/AddGrid';
import EditGrid from '../pages/EditGrid';
import EditGrids from '../pages/EditGrids';

export default function ManageGridsNav() {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName="Manage Grids">
            <Stack.Screen name="Manage Grids" component={ManageGrids}/>
            <Stack.Screen name="Add Grid" component={AddGrid}/>
            <Stack.Screen name="Edit Grids" component={EditGrids}/>
            <Stack.Screen name="Edit Grid" component={EditGrid}/>
        </Stack.Navigator>
    );
}