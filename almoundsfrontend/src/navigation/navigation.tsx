import React from 'react';
import {View} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator, DrawerItem } from '@react-navigation/drawer';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import Home from '../pages/Home';
import UserSettings from '../pages/UserSettings';
import DrawerContent from '../components/DrawerContent';
import Splash from '../pages/Splash';

import {AuthContext} from '../context';
import {styles} from '../style/NavigationStyle';

const AuthStack = createStackNavigator();
const Drawer = createDrawerNavigator();

export default function Navigation() {
    const [isLoading, setIsLoading] = React.useState(true);
    const [userToken, setUserToken] = React.useState(null);

    const authContext = React.useMemo(() => {
        return {
            signIn: () => {
                setIsLoading(false);
                setUserToken('asdf');
            },
            signOut: () => {
                setIsLoading(false);
                setUserToken(null);
            },
        }
    }, [])
    
    // Load for a certain amount of time, never try to reset the IsLoading variable
    React.useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000) 
    }, [])

    // Display splash screen before rendering
    if (isLoading) {
        return (
            <Splash/>
        );
    }
    return (
        <AuthContext.Provider value={authContext}>
            <NavigationContainer >
                {userToken? (
                    <Drawer.Navigator initialRouteName='Home' drawerContent={props => <DrawerContent{...props} />}>
                        <Drawer.Screen name="Home" component={Home}/>
                        <Drawer.Screen name="UserSettings" component={UserSettings}/>
                    </Drawer.Navigator>
                ) : (
                    <AuthStack.Navigator initialRouteName='Login'>
                        <AuthStack.Screen name="Login" component={Login} options={{headerShown:false}}/>
                        <AuthStack.Screen name="ForgotPassword" component={ForgotPassword}/>
                    </AuthStack.Navigator>
                )}
            </NavigationContainer>
        </AuthContext.Provider>
    );
}