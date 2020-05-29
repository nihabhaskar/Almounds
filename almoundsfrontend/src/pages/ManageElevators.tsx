import React from 'react';
import { Form, Label, Button } from 'native-base';
import { StyleSheet, View, Text } from 'react-native';
import Header from '../components/Header';
import {styles} from '../style/ManageElevatorsStyle';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';
import i18n, {changeLocaleLanguage} from '../locales/translations';

export default function ManageElevators(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);
    
    const onEdit = () => {
        props.navigation.navigate('Edit Elevators', {elevatorName: ""});
    }

    const onAdd = () => {
        props.navigation.navigate('Add Elevator');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('ManageElevators.Header')} type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('ManageElevators.Header')}</Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()}>
                            <Text style={styles.button}>{i18n.t('ManageElevators.Add_Elevator')}</Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()}>
                            <Text style={styles.button}>{i18n.t('ManageElevators.Edit_Elevators')}</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}