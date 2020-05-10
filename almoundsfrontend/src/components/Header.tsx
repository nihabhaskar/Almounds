import React from 'react';
import {Icon, Header, Left, Body, Title, Right} from 'native-base';
import {Text} from 'react-native';
import { styles } from '../style/HeaderStyle';

export default function MyHeader(props) {
    return(
        <Header style={styles.button}>
            <Left>
                { props.type === "md-menu" ?
                ( <Icon name={props.type} onPress={() => props.navigation.openDrawer()}/> ) :
                ( <Icon name={props.type} onPress={() => props.navigation.goBack()}/>) }
            </Left>
            <Body>
                <Title> {props.name} </Title>
            </Body>
            <Right/>
        </Header>
    );
};