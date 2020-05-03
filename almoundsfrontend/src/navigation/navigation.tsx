import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AuthContext } from '../context';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import Home from '../pages/Home';
import UserSettings from '../pages/UserSettings';
import Splash from '../pages/Splash';
import DrawerContent from '../components/DrawerContent';

export default function Navigation() {
    // navigation containers
    const AuthStack = createStackNavigator();
    const Drawer = createDrawerNavigator();

    // logged in and loading tokens
    const [isLoading, setIsLoading] = React.useState(true);
    const [userToken, setUserToken] = React.useState(null);

    // functions that are called to change these variables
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
    
    // load for a certain amount of time, never try to reset the isLoading variable
    React.useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000) 
    }, [])

    // display splash screen before rendering
    if (isLoading) {
        return (
            <Splash/>
        );
    }
    return (
        // conditionally based navigation system
        <AuthContext.Provider value={authContext}>
            <NavigationContainer>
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