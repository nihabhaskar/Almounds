import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {AuthContext} from '../navigation/context';
import Header from '../components/Header';

export default function ViewAllAssignments(props) { 
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Views Assignments" type="md-menu"/>
            <View style={styles.container}>
                <Text>Get ViewsAllAssignments</Text>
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
