import React from 'react';
import { View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthContext } from '../context';
import { styles } from '../style/NavigationStyle';

export default function DrawerComponent(props) {
    // signOut function from Navigation
    const { signOut } = React.useContext(AuthContext);
    // items in custom navigation drawer
    return (
        <View style={{flex:1}}>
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
                        onPress={() => {props.navigation.navigate('Home')}}/>
                </Drawer.Section>
                <Drawer.Section style={styles.regularSection}>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="settings-outline"
                                color={color}
                                size={size} />
                        )}
                        label="Settings" 
                        onPress={() => {props.navigation.navigate('UserSettings')}}/>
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
                    onPress={() => {signOut()}}/>
            </Drawer.Section>
        </View>
    );
}