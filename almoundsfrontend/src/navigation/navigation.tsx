import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AuthContext, LocalizationContext } from './context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Dimensions } from 'react-native';
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import AdminDrawerContent from '../components/AdminDrawerContent';
import ScalerDrawerContent from '../components/ScalerDrawerContent';
import EscortDrawerContent from '../components/EscortDrawerContent';
import ManualOverride from '../pages/ManualOverride';
import ObtainAssignment from '../pages/ObtainAssignment';
import EnterNewTruck from '../pages/EnterNewTruck';
import EnterFinalWeight from '../pages/EnterFinalWeight';
import UserSettings from '../pages/UserSettings';
import LoadInfo from '../pages/LoadInfo';
import EmptyCell from '../pages/EmptyCell';
import Home from '../pages/Home';
import EditLoad from '../pages/EditLoad';
import EditPriorLoads from '../pages/EditPriorLoads';
import ManageElevators from '../pages/ManageElevators';
import AddElevator from '../pages/AddElevator';
import EditElevator from '../pages/EditElevator';
import EditElevators from '../pages/EditElevators';
import ManageGrids from '../pages/ManageGrids';
import AddGrid from '../pages/AddGrid';
import EditGrid from '../pages/EditGrid';
import EditGrids from '../pages/EditGrids';
import ManageUsers from '../pages/ManageUsers';
import AddUser from '../pages/AddUser';
import EditUser from '../pages/EditUser';
import EditUsers from '../pages/EditUsers';
import ViewsAssignments from '../pages/ViewAssignments'
import ViewAllAssignments from '../pages/ViewAllAssignments'
import { loadLocale } from '../locales/translations'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

let width = Dimensions.get('window').width;

// Home Stack
const HomeNav = createStackNavigator();
const HomeNavScreen = () => (
    <HomeNav.Navigator initialRouteName="Home" headerMode="none">
        <HomeNav.Screen name="Home" component={Home}/>
        <HomeNav.Screen name="Load Info" component={LoadInfo}/>
        <HomeNav.Screen name="Empty Cell" component={EmptyCell}/>
        <HomeNav.Screen name="Manage Elevators" component={ManageElevatorsNavScreen}/>
    </HomeNav.Navigator>
);

// Edit Prior Loads Stack
const EditLoadsNav = createStackNavigator();
const EditLoadsNavScreen = () => (
    <EditLoadsNav.Navigator initialRouteName="Edit Prior Loads" headerMode="none">
        <EditLoadsNav.Screen name="Edit Prior Loads" component={EditPriorLoads}/>
        <EditLoadsNav.Screen name="Edit Load" component={EditLoad}/>
    </EditLoadsNav.Navigator>
);

// Manage Elevators Stack
const ManageElevatorsNav = createStackNavigator();
const ManageElevatorsNavScreen = () => (
    <ManageElevatorsNav.Navigator initialRouteName="Manage Elevators" headerMode="none">
        <ManageElevatorsNav.Screen name="Manage Elevators" component={ManageElevators}/>
        <ManageElevatorsNav.Screen name="Add Elevator" component={AddElevator}/>
        <ManageElevatorsNav.Screen name="Edit Elevators" component={EditElevators}/>
        <ManageElevatorsNav.Screen name="Edit Elevator" component={EditElevator}/>
    </ManageElevatorsNav.Navigator>
);

// Manage Grids Stack
const ManageGridsNav = createStackNavigator();
const ManageGridsNavScreen = () => (
    <ManageGridsNav.Navigator initialRouteName="Manage Grids" headerMode="none">
        <ManageGridsNav.Screen name="Manage Grids" component={ManageGrids}/>
        <ManageGridsNav.Screen name="Add Grid" component={AddGrid}/>
        <ManageGridsNav.Screen name="Edit Grids" component={EditGrids}/>
        <ManageGridsNav.Screen name="Edit Grid" component={EditGrid}/>
    </ManageGridsNav.Navigator>
);

// Manage Users Stack
const ManageUsersNav = createStackNavigator();
const ManageUsersNavScreen = () => (
    <ManageUsersNav.Navigator initialRouteName="Manage Users" headerMode="none">
        <ManageUsersNav.Screen name="Manage Users" component={ManageUsers}/>
        <ManageUsersNav.Screen name="Add User" component={AddUser}/>
        <ManageUsersNav.Screen name="Edit Users" component={EditUsers}/>
        <ManageUsersNav.Screen name="Edit User" component={EditUser}/>
    </ManageUsersNav.Navigator>
);

const AssignmentNav = createBottomTabNavigator();
const AssignmentNavScreen = () => (
    <AssignmentNav.Navigator tabBarOptions={{
        activeTintColor: '#e91e63',
        labelStyle: {
            fontSize: 0.03 * width,
            margin: 0,
            padding: 0,
        },
        
      }}>
        <AssignmentNav.Screen name="Obtain Assignment" 
            component={ObtainAssignment} options={{
                unmountOnBlur: true,
                tabBarLabel: 'Obtain Assignment',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="clipboard-plus" color={color} size={size} />
                ),
              }}/>
        <AssignmentNav.Screen name="View My Assignments" 
            component={ViewsAssignments} options={{
                unmountOnBlur: true,
                tabBarLabel: 'View My Assignments',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="clipboard-check" color={color} size={size} />
                ),
              }}/>
        <AssignmentNav.Screen name="View All Assignments" 
            component={ViewAllAssignments} options={{
                unmountOnBlur: true,
                tabBarLabel: 'View All Assignments',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="clipboard-text" color={color} size={size} />
                ),
              }}/>
    </AssignmentNav.Navigator>
)

const EscortAssignmentNav = createBottomTabNavigator();
const EscortAssignmentNavScreen = () => (
    <EscortAssignmentNav.Navigator tabBarOptions={{
        activeTintColor: '#e91e63',
        labelStyle: {
            fontSize: 0.03 * width,
            margin: 0,
            padding: 0,
        },
        
      }}>
        <EscortAssignmentNav.Screen name="Obtain Assignment" 
            component={ObtainAssignment} options={{
                unmountOnBlur: true,
                tabBarLabel: 'Obtain Assignment',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="clipboard-plus" color={color} size={size} />
                ),
              }}/>
        <EscortAssignmentNav.Screen name="View My Assignments" 
            component={ViewsAssignments} options={{
                unmountOnBlur: true,
                tabBarLabel: 'View My Assignments',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="clipboard-check" color={color} size={size} />
                ),
              }}/>
    </EscortAssignmentNav.Navigator>
)

// Login Stack
const AuthStack = createStackNavigator();
const AuthStackScreen = () => (
    <AuthStack.Navigator initialRouteName="Login" headerMode="none">
        <AuthStack.Screen name="Login" component={Login} />
        <AuthStack.Screen name="ForgotPassword" component={ForgotPassword}/>
    </AuthStack.Navigator>
);

// Admin Drawer
const AdminDrawer = createDrawerNavigator();
const AdminDrawerScreen = () => (
    <AdminDrawer.Navigator initialRouteName="Home Navigation" drawerContent={props => <AdminDrawerContent{...props}/>}>
        <AdminDrawer.Screen name="Home Navigation" component={HomeNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Manage Grids Navigation" component={ManageGridsNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Manage Users Navigation" component={ManageUsersNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Manage Elevators Navigation" component={ManageElevatorsNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Manual Override" component={ManualOverride} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Assignments" component={AssignmentNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Enter New Truck" component={EnterNewTruck} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Edit Prior Loads Navigation" component={EditLoadsNavScreen} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="Enter Final Weight" component={EnterFinalWeight} options={{unmountOnBlur: true}}/>
        <AdminDrawer.Screen name="User Settings" component={UserSettings} options={{unmountOnBlur: true}}/>
    </AdminDrawer.Navigator> 
);

// Scaler Drawer
const ScalerDrawer = createDrawerNavigator();
const ScalerDrawerScreen = () => (
    <ScalerDrawer.Navigator initialRouteName="Home Navigation" drawerContent={props => <ScalerDrawerContent{...props} />}>
        <ScalerDrawer.Screen name="Home Navigation" component={HomeNavScreen} options={{unmountOnBlur: true}}/>
        <ScalerDrawer.Screen name="Enter New Truck" component={EnterNewTruck} options={{unmountOnBlur: true}}/>
        <ScalerDrawer.Screen name="Edit Prior Loads Navigation" component={EditLoadsNavScreen} options={{unmountOnBlur: true}}/>
        <ScalerDrawer.Screen name="Enter Final Weight" component={EnterFinalWeight} options={{unmountOnBlur: true}}/>
        <ScalerDrawer.Screen name="User Settings" component={UserSettings} options={{unmountOnBlur: true}}/>
    </ScalerDrawer.Navigator> 
);

// Escort Drawer
const EscortDrawer = createDrawerNavigator();
const EscortDrawerScreen = () => (
    <EscortDrawer.Navigator initialRouteName="Home Navigation" 
        drawerContent={props => <EscortDrawerContent{...props} />}>
        <EscortDrawer.Screen name="Home Navigation" component={HomeNavScreen} options={{unmountOnBlur: true}}/>
        <EscortDrawer.Screen name="Assignments" component={EscortAssignmentNavScreen} options={{unmountOnBlur: true}}/>
        <EscortDrawer.Screen name="User Settings" component={UserSettings} options={{unmountOnBlur: true}}/>
    </EscortDrawer.Navigator>
);

// Overall Stack
const RootStack = createDrawerNavigator();
const RootStackScreen = ({adminToken, scalerToken, escortToken}) => (
    <RootStack.Navigator>
        {adminToken? (
            <RootStack.Screen name="Admin" component={AdminDrawerScreen}/>
        ) : ( scalerToken? (
            <RootStack.Screen name="Scaler" component={ScalerDrawerScreen}/>
        ) : ( escortToken? (
            <RootStack.Screen name="Escort" component={EscortDrawerScreen}/>
        ) : (
            <RootStack.Screen name="Auth" component={AuthStackScreen}/> 
        )))}
    </RootStack.Navigator>
);

export default function Navigation() {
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
            setCurrUser: (currUser) => {
                currentUser = currUser;
            },
            getCurrUser: () => {
                return currentUser;
            }
        }
    }, [])
    const init = async () => {
        await loadLocale()
    }

    // load for a certain amount of time, never try to reset the isLoading variable
    React.useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000) 
        init()
    }, [])

    // display splash screen before rendering
    if (isLoading) {
        return (
            <Splash/>
        );
    }
    
    return (
        // Display the root stack, passing in the user tokens
        <AuthContext.Provider value={authContext}>
                <NavigationContainer>
                    <RootStackScreen adminToken={adminToken} escortToken={escortToken} scalerToken={scalerToken} />
                </NavigationContainer>
        </AuthContext.Provider>
    );
}
