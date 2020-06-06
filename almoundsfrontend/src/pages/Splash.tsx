import React from 'react';
import { View, Image, ImageBackground,StyleSheet } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

export default function Splash() { 
    return (
        <View style={styles.container}>
            <Spinner
                visible={true}
                textContent={'Loading...'}
                textStyle={styles.spinnerTextStyle}
            />
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },   
    backgroundImage:{
        flex: 1,
        width: '100%',
        height: '100%',
        justifyContent: "center",
        alignItems: "center",
        opacity: 1
    }, 
    logo: {
        width: '80%',
        height: '40%',
        alignSelf: 'center',
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
});