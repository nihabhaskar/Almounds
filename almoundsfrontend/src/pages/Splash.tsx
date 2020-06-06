import React from 'react';
import { View, Image, ImageBackground,StyleSheet } from 'react-native';
import { useFonts } from '@use-expo/font';
import Spinner from 'react-native-loading-spinner-overlay';
import { AppLoading } from 'expo';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

export default function Splash() { 
    const [isLoaded] = useFonts(customFonts);
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={styles.container}>
                <Spinner
                    visible={true}
                    textContent={'Loading...'}
                    textStyle={styles.spinnerTextStyle}
                />
            </View>
        );
    }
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