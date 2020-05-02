import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

export default function SideBar() {
    const Drawer = createDrawerNavigator();
  
    return (
    <Drawer.Navigator>
        <Drawer.Screen name="Feed" component={} />
        <Drawer.Screen name="Article" component={} />
      </Drawer.Navigator>
    );
  }