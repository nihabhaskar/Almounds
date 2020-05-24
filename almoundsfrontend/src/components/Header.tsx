import React from 'react';
import { useFonts } from '@use-expo/font';
import { StyleSheet, Dimensions } from 'react-native';
import { Icon, Header, Left, Body, Title, Right } from 'native-base';
import { AppLoading } from 'expo';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf')
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

const styles = StyleSheet.create({
    button: {
        paddingLeft: 20,
    },
    name: {
        borderStyle: 'solid',
        borderColor: 'black',
    },
    header: {
        fontFamily: 'Quicksand-Medium',
    }
  });

export default function MyHeader(props) {
    // Font
    const [isLoaded] = useFonts(customFonts);

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return(
            <Header style={styles.button}>
                <Left>
                    { props.type === "md-menu" ?
                    ( <Icon name={props.type} onPress={ () => props.navigation.openDrawer() } /> ) :
                    ( <Icon name={props.type} onPress={ () => props.navigation.goBack()} /> ) }
                </Left>
                <Body style={{flex: 2}}>
                    <Title style={styles.header}> {props.name} </Title>
                </Body>
                <Right/>
            </Header>
        );
    };
};