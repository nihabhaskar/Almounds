import React from 'react';
import { View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthContext } from '../navigation/context';
import { styles } from '../style/DrawerStyle';
import i18n, {changeLocaleLanguage} from '../locales/translations';

export default function EscortDrawerContent(props) {
    // signOut function from Navigation
    const { signOut, getCurrUser } = React.useContext(AuthContext);

    let user = getCurrUser()
    changeLocaleLanguage(user.language)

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
                        label={i18n.t('SideBar.Home')}
                        onPress={() => {props.navigation.navigate('Home Navigation')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="plus"
                                color={color}
                                size={size} />
                        )}
                        label={i18n.t('SideBar.Get_Drop_Off')}
                        onPress={() => {props.navigation.navigate('Get New Drop Off')}}/>
                    <DrawerItem
                        icon={({color, size}) =>(
                            <Icon 
                                name="settings-outline"
                                color={color}
                                size={size} />
                        )}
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
                    label={i18n.t('SideBar.Logout')} 
                    onPress={() => {signOut(props)}}/>
            </Drawer.Section>
        </View>
    );
}