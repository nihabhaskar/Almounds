import React from 'react';
import {Icon, Header, Left, Body, Title, Right} from 'native-base';
import { styles } from '../style/HeaderStyle';

export default function MyHeader(props) {
    return(
        <Header style={styles.button}>
            <Left>
                { props.type === "md-menu" ?
                ( <Icon name={props.type} onPress={ () => props.navigation.openDrawer() } /> ) :
                ( <Icon name={props.type} onPress={   () => props.navigation.goBack()} /> ) }
            </Left>
            <Body style={{flex: 2}}>
                <Title style={styles.header}> {props.name} </Title>
            </Body>
            <Right/>
        </Header>
    );
};