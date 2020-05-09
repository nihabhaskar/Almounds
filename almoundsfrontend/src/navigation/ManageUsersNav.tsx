import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ManageUsers from '../pages/ManageUsers';
import AddUser from '../pages/AddUser';
import EditUser from '../pages/EditUser';
import EditUsers from '../pages/EditUsers';

export default function ManageUsersNav() {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator initialRouteName="Manage Users">
            <Stack.Screen name="Manage Users" component={ManageUsers}/>
            <Stack.Screen name="Add User" component={AddUser}/>
            <Stack.Screen name="Edit Users" component={EditUsers}/>
            <Stack.Screen name="Edit User" component={EditUser}/>
        </Stack.Navigator>
    );
}