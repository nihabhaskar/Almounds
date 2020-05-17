import React from 'react';
import { View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthContext } from '../navigation/context';
import { styles } from '../style/DrawerStyle';

export default function AdminDrawerContent(props) {
    // signOut function from Navigation
    const { signOut } = React.useContext(AuthContext);
    // items in custom navigation drawer
    return (
        <View style={styles.drawer}>
            <DrawerContentScrollView {...props}>
                <Drawer.Section style={styles.regularSection}>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="home-outline"
                                color={color}
                                size={size} />
                        )}
                        label="Home" 
                        onPress={() => {props.navigation.navigate('Home Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="checkerboard"
                                color={color}
                                size={size} />
                        )}
                        label="Manage Grids" 
                        onPress={() => {props.navigation.navigate('Manage Grids Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="account-supervisor"
                                color={color}
                                size={size} />
                        )}
                        label="Manage Users" 
                        onPress={() => {props.navigation.navigate('Manage Users Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="clipboard-arrow-right-outline"
                                color={color}
                                size={size} />
                        )}
                        label="Manage Elevators" 
                        onPress={() => {props.navigation.navigate('Manage Elevators Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="lock-outline"
                                color={color}
                                size={size} />
                        )}
                        label="Manual Override" 
                        onPress={() => {props.navigation.navigate('Manual Override')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="plus"
                                color={color}
                                size={size} />
                        )}
                        label="Get New Drop Off" 
                        onPress={() => {props.navigation.navigate('Get New Drop Off')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="car"
                                color={color}
                                size={size} />
                        )}
                        label="Enter New Truck" 
                        onPress={() => {props.navigation.navigate('Enter New Truck')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="pencil"
                                color={color}
                                size={size} />
                        )}
                        label="Edit Prior Loads" 
                        onPress={() => {props.navigation.navigate('Edit Prior Loads Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="scale-balance"
                                color={color}
                                size={size} />
                        )}
                        label="Enter Final Weight" 
                        onPress={() => {props.navigation.navigate('Enter Final Weight Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="settings-outline"
                                color={color}
                                size={size} />
                        )}
                        label="Settings" 
                        onPress={() => {props.navigation.navigate('User Settings')}}/>
                </Drawer.Section>
            </DrawerContentScrollView>
            <Drawer.Section style={styles.bottomSection}>
                <DrawerItem
                    icon={({color, size}) =>(
                        <Icon 
                            name="exit-to-app"
                            color={color}
                            size={size} />
                    )}
                    label="Log Out" 
                    onPress={() => {signOut(props)}}/>
            </Drawer.Section>
        </View>
    );
}