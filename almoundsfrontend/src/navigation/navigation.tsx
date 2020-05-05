import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AuthContext } from './context';
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import AdminDrawerContent from '../components/AdminDrawerContent';
import ScalerDrawerContent from '../components/ScalerDrawerContent';
import EscortDrawerContent from '../components/EscortDrawerContent';
import HomeNav from './HomeNav';
import ManageGridsNav from './ManageGridsNav';
import ManageUsersNav from './ManageUsersNav';
import ManageElevatorsNav from './ManageElevatorsNav';
import ManualOverride from '../pages/ManualOverride';
import GetNewDropOff from '../pages/GetNewDropOff';
import EnterNewTruck from '../pages/EnterNewTruck';
import EditPriorLoadsNav from './EditPriorLoadsNav';
import EnterFinalWeight from '../pages/EnterFinalWeight';
import UserSettings from '../pages/UserSettings';



export default function Navigation() {
    // navigation containers
    const AuthStack = createStackNavigator();
    const AdminDrawer = createDrawerNavigator();
    const ScalerDrawer = createDrawerNavigator();
    const EscortDrawer = createDrawerNavigator();

    // loading, and user role tokens
    const [isLoading, setIsLoading] = React.useState(true);
    const [escortToken, setEscortToken] = React.useState(null);
    const [adminToken, setAdminToken] = React.useState(null);
    const [scalerToken, setScalerToken] = React.useState(null);
    let currentUser = null;

    // functions that are called to change these variables
    const authContext = React.useMemo(() => {
        return {
            admin: () => {
                setIsLoading(false);
                setAdminToken('valid');
            },
            scaler: () => {
                setIsLoading(false);
                setScalerToken('valid');
            },
            escort: () => {
                setIsLoading(false);
                setEscortToken('valid');
            },
            signOut: () => {
                setIsLoading(false);
                setEscortToken(null);
                setAdminToken(null);
                setScalerToken(null);
                currentUser = null;
            },
            setcurruser: (currUser) => {
                currentUser = currUser;
            },
            getcurruser: () => {
                return currentUser;
            }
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
                {adminToken? (
                        <AdminDrawer.Navigator initialRouteName='Home' drawerContent={props => <AdminDrawerContent{...props}/>}>
                            <AdminDrawer.Screen name="Home Navigation" component={HomeNav} />
                            <AdminDrawer.Screen name="Manage Grids Navigation" component={ManageGridsNav}/>
                            <AdminDrawer.Screen name="Manage Users Navigation" component={ManageUsersNav}/>
                            <AdminDrawer.Screen name="Manage Elevators Navigation" component={ManageElevatorsNav}/>
                            <AdminDrawer.Screen name="Manual Override" component={ManualOverride}/>
                            <AdminDrawer.Screen name="Get New Drop Off" component={GetNewDropOff}/>
                            <AdminDrawer.Screen name="Enter New Truck" component={EnterNewTruck}/>
                            <AdminDrawer.Screen name="Edit Prior Loads Navigation" component={EditPriorLoadsNav}/>
                            <AdminDrawer.Screen name="Enter Final Weight" component={EnterFinalWeight}/>
                            <AdminDrawer.Screen name="User Settings" component={UserSettings}/>
                        </AdminDrawer.Navigator> 
                ) : ( scalerToken? (
                    <ScalerDrawer.Navigator initialRouteName='Home' drawerContent={props => <ScalerDrawerContent{...props} />}>
                        <ScalerDrawer.Screen name="Home Navigation" component={HomeNav}/>
                        <ScalerDrawer.Screen name="Enter New Truck" component={EnterNewTruck}/>
                        <ScalerDrawer.Screen name="Edit Prior Loads Navigation" component={EditPriorLoadsNav}/>
                        <ScalerDrawer.Screen name="Enter Final Weight" component={EnterFinalWeight}/>
                        <ScalerDrawer.Screen name="User Settings" component={UserSettings}/>
                    </ScalerDrawer.Navigator> 
                ) : ( escortToken? (
                    <EscortDrawer.Navigator initialRouteName='Home Navigation' drawerContent={props => <EscortDrawerContent{...props} />}>
                        <EscortDrawer.Screen name="Home Navigation" component={HomeNav}/>
                        <EscortDrawer.Screen name="Get New Drop Off" component={GetNewDropOff}/>
                        <EscortDrawer.Screen name="User Settings" component={UserSettings}/>
                    </EscortDrawer.Navigator>
                ) : (
                    <AuthStack.Navigator initialRouteName='Login'>
                        <AuthStack.Screen name="Login" component={Login} options={{headerShown:false}}/>
                        <AuthStack.Screen name="ForgotPassword" component={ForgotPassword}/>
                    </AuthStack.Navigator>    
                )))}
            </NavigationContainer>
        </AuthContext.Provider>
    );
}
