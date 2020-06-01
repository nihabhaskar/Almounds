import React from 'react';
import { useFonts } from '@use-expo/font';
import { StyleSheet, Dimensions } from 'react-native';
import { Icon, Header, Left, Body, Title, Right } from 'native-base';
import { AppLoading } from 'expo';

const customFonts = {
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf')
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

const styles = StyleSheet.create({
    button: {
        paddingLeft: 20,
    },
    text: {
        paddingRight: 20,
        flex: 10,
    },
    name: {
        borderStyle: 'solid',
        borderColor: 'black',
    },
    header: {
        fontFamily: 'Quicksand-Bold',
    }
  });

export default function MyHeader(props) {
    const [isLoaded] = useFonts(customFonts);

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return(
            <Header style={styles.button}>
                <Left style={{flex: 1}}>
                    { props.type === "md-menu" ?
                    ( <Icon name={props.type} onPress={ () => props.navigation.openDrawer() } /> ) :
                    ( <Icon name={props.type} onPress={ () => props.navigation.goBack()} /> ) }
                </Left>
                <Body style={styles.text}>
                    <Title style={styles.header}>{props.name}</Title>
                </Body>
                <Right style={{flex: 1}}/>
            </Header>
        );
    };
};