import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {AuthContext} from '../navigation/context';
import Header from '../components/Header';

export default function ObtainAssignment(props) { 
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Get New Drop Off" type="md-menu"/>
            <View style={styles.container}>
                <Text>Get A Drop Off Location {user.last_name}</Text>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
});
