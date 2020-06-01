import React from 'react';
import { useFonts } from '@use-expo/font';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations'

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
    drawer: {
        flex:1, 
    },
    bottomSection: {
        marginBottom: 15,
        borderTopWidth: 1,
        borderTopColor: '#f4f4f4',
        borderBottomColor: '#ffffff',
    },
    regularSection: {
        borderTopWidth: 1,
        borderTopColor: '#ffffff',
        borderBottomColor: '#ffffff',
    },
    text: {
        fontFamily: "Quicksand-Medium",
    },
});

export default function AdminDrawerContent(props) {
    const [isLoaded] = useFonts(customFonts);
    // signOut function from Navigation
    const { signOut, getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);
    
    if (!isLoaded) {
        return <AppLoading/>
    } else {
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
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Home')}
                            onPress={() => {props.navigation.navigate('Home Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="checkerboard"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Manage_Grids')}
                            onPress={() => {props.navigation.navigate('Manage Grids Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="account-supervisor"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Manage_Users')}
                            onPress={() => {props.navigation.navigate('Manage Users Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="alpha-e-box-outline"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Manage_Elevators')}
                            onPress={() => {props.navigation.navigate('Manage Elevators Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="lock-open-outline"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Manual_Override')}
                            onPress={() => {props.navigation.navigate('Manual Override Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="clipboard-check-outline"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Assignments')}
                            onPress={() => {props.navigation.navigate('Assignments')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="dump-truck"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Enter_Truck')}
                            onPress={() => {props.navigation.navigate('Enter New Truck')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="pencil"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Edit_Loads')}
                            onPress={() => {props.navigation.navigate('Edit Loads Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="scale-balance"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Enter_Final_Weight')}
                            onPress={() => {props.navigation.navigate('Enter Final Weight Navigation')}}/>
                        <DrawerItem
                            icon={({color, size}) =>(
                                <Icon 
                                    name="settings-outline"
                                    color={color}
                                    size={size} />
                            )}
                            labelStyle={{fontFamily: 'Quicksand-Medium'}}
                            label={i18n.t('SideBar.Settings')}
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
                        labelStyle={{fontFamily: 'Quicksand-Medium'}}
                        label={i18n.t('SideBar.Logout')}
                        onPress={() => {signOut(props)}}/>
                </Drawer.Section>
            </View>
        );
    }
}