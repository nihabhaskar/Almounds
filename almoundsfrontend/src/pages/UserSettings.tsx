import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem, KeyboardAwareScrollView } from 'native-base';
import { StyleSheet, View, Text, Modal} from 'react-native';
import { styles } from '../style/UserSettingsStyle';
import Header from '../components/Header';

export default function UserSettings(props) {

    const [name, setName] = useState("");
    const [language, setLanguage] = useState("");
    const [isSelected, setSelection] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword1, setNewPassword1] = useState("");
    const [newPassword2, setNewPassword2] = useState("");
    const [showModal, setModal] = useState(false);
    const [showInnerModal, setInnerModal] = useState(false);

    const onUpdate = (event) => {
        // TODO: need to be completed for functionality
        props.navigation.navigate('Home Navigation');
    }

    const onCancel = (event) => {
        // TODO: need to be completed for functionality

        setInnerModal(false);
        setModal(false);
    }

    const changePassword = (event) => {
        // TODO: need to be completed for functionality

        setModal(true);

    }

    const checkCurrentPassword = (event) => {
        // TODO: need to be completed for functionality

        setInnerModal(true);

    }

    const getNewPassword = (event) => {
        // TODO: need to be completed for functionality

        setInnerModal(false);
        setModal(false);

    }

    const changeToSpanish = (event) => {
        // TODO: need to be completed for functionality

        setSelection(!isSelected);
        setLanguage("Spanish");

    }

    const changeToEnglish = (event) => {
        // TODO: need to be completed for functionality

        setSelection(!isSelected);
        setLanguage("English");

    }

    return (
        <KeyboardAwareScrollView style={styles.container} behavior="padding">
            <View style={{flex: 1}}>
                <Header {...props} name="User Settings!" type="md-menu"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>User Settings</Label>
                        <View style={styles.RowInput}>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>First Name:</Label>
                                <Input placeholder="First Name using Query" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                            </Item>
                        </View>
                        <View style={styles.RowInput}>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>Last Name:</Label>
                                <Input placeholder="Last Name using Query" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                            </Item>
                        </View>
                        <View style={styles.RowInput}>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label style={styles.label}>Language:</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                            <CheckBox checked={isSelected} onPress={(event) => changeToSpanish(event)} color="#00BFFF"/>
                                <Body>
                                    <Label>    Spanish</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                                <CheckBox checked={!isSelected} onPress={(event) => changeToEnglish(event)} color="#00BFFF"/>
                                <Body>
                                    <Label>    English</Label>
                                </Body>
                            </ListItem>
                        </View>
                        <Button style={styles.buttonCont} onPress={(event) => changePassword(event)} >
                                <Text style={styles.button}>Change Password</Text>
                        </Button>
                        <View style={styles.container}>
                            <Modal visible={showModal}>
                                <View style={styles.container}>
                                    <Form style={styles.form}>
                                        <View style={styles.RowInput}>
                                            <Item FloatingLabel style={styles.label} disabled={true}>
                                                <Label>Current Password</Label>
                                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setCurrentPassword(text)} />
                                            </Item>
                                            <Button style={styles.buttonCont} onPress={(event) => checkCurrentPassword(event)} >
                                                <Text style={styles.button}>Submit</Text>
                                            </Button>
                                            <Modal visible={showInnerModal}>
                                                <View style={styles.container}>
                                                    <Form style={styles.form}>
                                                        <Item FloatingLabel style={styles.label} disabled={true}>
                                                            <Label>New Password</Label>
                                                            <Input placeholder="at least 6 characters." returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword1(text)} />
                                                        </Item>
                                                        <Text></Text>
                                                        <Item FloatingLabel style={styles.label} disabled={true}>
                                                            <Label>New Password</Label>
                                                            <Input placeholder="Please enter again." returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword2(text)} />
                                                        </Item>
                                                        <Button style={styles.buttonCont} onPress={(event) => getNewPassword(event)} >
                                                            <Text style={styles.button}>Confirm</Text>
                                                        </Button>
                                                        <Text></Text>
                                                        <Button style={styles.buttonCont} onPress={(event) => onCancel(event)} >
                                                            <Text style={styles.button}>Cancel</Text>
                                                        </Button>
                                                    </Form>
                                                </View>
                                            </Modal>
                                        </View>
                                        <Text></Text>
                                        <Button style={styles.buttonCont} onPress={(event) => onCancel(event)} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                    </Form>
                                </View>
                            </Modal>
                        </View>
                        <Text></Text>
                        <Button style={styles.buttonCont} onPress={(event) => onUpdate(event)} >
                                <Text style={styles.button}>Update</Text>
                        </Button>
                    </Form>
                </View>
            </View>
        </KeyboardAwareScrollView>
    );
}
