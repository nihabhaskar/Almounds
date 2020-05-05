import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {AuthContext} from '../navigation/context';

export default function Home({navigation}) { 
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    return (
        <View style={styles.container}>
            <Text>hi {user.first_name}</Text>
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