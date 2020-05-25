import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal, Alert } from 'react-native';
import { styles } from '../style/AddElevatorStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';

export default function AddElevator(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const [name, setName] = useState("");
    const [row, setRows] = useState(0);
    const [column, setColumns] = useState(0);
    const [tempRows, setTempRows] = useState('');
    const [tempColumns, setTempColumns] = useState('');
    const [modal, setModal] = useState(false);

    const createAlert = (title:string, body:string) =>
    Alert.alert(
      title,
      body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const showModal = () => {
        // TODO: need to be completed for functionality
        if (name === '' || tempRows === '' || tempColumns === '') {
            createAlert(i18n.t('AddElevator.IncompleteAlertTitle'), i18n.t('AddElevator.IncompleteAlertBody'));
            return;
        }
        if (isNaN(parseInt(tempRows, 10))){
            createAlert(i18n.t('AddElevator.RowAlertTitle'), i18n.t('AddElevator.RowAlertBody'));
            return;
        } else {
            setRows(parseInt(tempRows, 10));
        }
        if (isNaN(parseInt(tempColumns, 10))){
            createAlert(i18n.t('AddElevator.ColAlertTitle'), i18n.t('AddElevator.ColAlertBody'));
            return;
        } else {
            setColumns(parseInt(tempColumns, 10));
        }
        setModal(true);
    }

    const onSubmit = () => {
        // TODO: need to be completed for functionality
        props.navigation.navigate('Manage Elevators');
    }

    const hideModal = () => {
        // TODO: need to be completed for functionality
        setModal(false);
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('AddElevator.Header')} type="md-arrow-round-back"/>
            <KeyboardAwareScrollView 
                style={{ backgroundColor: '#874c16' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('AddElevator.Form_Title')}</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>{i18n.t('AddElevator.Name')}</Label>
                        <Input style={styles.text} placeholder="Num1" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>{i18n.t('AddElevator.Row')}</Label>
                        <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>{i18n.t('AddElevator.Col')}</Label>
                        <Input style={styles.text} placeholder="3" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempColumns(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => showModal()} >
                            <Text style={styles.button}>{i18n.t('AddElevator.Submit')}</Text>
                        </Button>
                    </View>
                    <Modal visible={modal}>
                            <View style={styles.container}>
                                <Text style={styles.label1}>{i18n.t('AddElevator.ConfirmationP1')}{name}{i18n.t('AddElevator.ConfirmationP2')}{tempRows}{i18n.t('AddElevator.ConfirmationP3')}{tempColumns}{i18n.t('AddElevator.ConfirmationP4')}</Text>
                                <Button style={styles.buttonCont1} onPress={() => onSubmit()} >
                                    <Text style={styles.button1}>{i18n.t('AddElevator.Add')} '{name}'</Text>
                                </Button>
                                <Text></Text>
                                <Button style={styles.buttonCont1} onPress={() => hideModal()} >
                                    <Text style={styles.button1}>{i18n.t('AddElevator.Cancel')}</Text>
                                </Button>
                            </View>
                    </Modal>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}