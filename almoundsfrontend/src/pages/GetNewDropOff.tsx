import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {AuthContext} from '../navigation/context';

export default function GetNewDropOff({navigation}) { 
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    
    return (
        <View style={styles.container}>
            <Text>Get A Drop Off Location {user.last_name}</Text>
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