import React, { useState } from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditElevatorsStyle';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';

export default function EditElevators(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const [elevator, setElevator] = useState("");
    const createAlert = () =>
    Alert.alert(
        i18n.t('EditElevators.AlertTitle'),
        i18n.t('EditElevators.AlertBody'),
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    /* TODO: calculate array values using queries to 
     * complete functionality */
    let elevatorsData = [{
        value: 'Elie',
        }, {
        value: 'Eleanor',
        }, {
        value: 'Eliana',
        }];

    const onConfirm = () => {
        // TODO: set props/values that can be used for Edit Elevator page
        // HELPFUL: look at editElevator.tsx for an idea of what values are needed
        if (elevator === "") {
            createAlert();
            return;
        }

        props.navigation.navigate('Edit Elevator', {elevatorName: elevator});
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('EditElevators.Header')} type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('EditElevators.Select')}</Label>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label={i18n.t('EditElevators.Dropdown')} data={elevatorsData} onChangeText={(value) => setElevator(value)} />
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onConfirm()} >
                            <Text style={styles.button}>{i18n.t('EditElevators.Confirm')}</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}