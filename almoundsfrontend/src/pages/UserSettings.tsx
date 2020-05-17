import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal} from 'react-native';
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

    const onUpdate = () => {
        // TODO: need to be completed for functionality
        props.navigation.navigate('Home Navigation');
    }

    const onCancel = () => {
        // TODO: need to be completed for functionality
        setInnerModal(false);
        setModal(false);
    }

    const changePassword = () => {
        // TODO: need to be completed for functionality
        setModal(true);
    }

    const checkCurrentPassword = () => {
        // TODO: need to be completed for functionality
        setInnerModal(true);
    }

    const getNewPassword = () => {
        // TODO: need to be completed for functionality
        setInnerModal(false);
        setModal(false);
    }

    const changeToSpanish = () => {
        // TODO: need to be completed for functionality
        setSelection(!isSelected);
        setLanguage("Spanish");
    }

    const changeToEnglish = () => {
        // TODO: need to be completed for functionality
        setSelection(!isSelected);
        setLanguage("English");
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="User Settings" type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>User Settings</Label>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>First Name:</Label>
                        <Input style={styles.text} placeholder="Current First Name" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>Last Name:</Label>
                        <Input style={styles.text} placeholder="Current Last Name" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>Language:</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                    </Item>
                    <ListItem>
                    <CheckBox checked={isSelected} onPress={() => changeToSpanish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>Spanish</Label>
                        </Body>
                    </ListItem>
                    <ListItem>
                        <CheckBox checked={!isSelected} onPress={() => changeToEnglish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>English</Label>
                        </Body>
                    </ListItem>
                    <Button style={styles.buttonCont} onPress={() => changePassword()} >
                        <Text style={styles.button}>Change Password</Text>
                    </Button>
                    <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update</Text>
                    </Button>
                    <View style={styles.container}>
                        <Modal visible={showModal}>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                    <View>
                                        <Item style={styles.label} disabled={true}>
                                            <Input placeholder="Current Password" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setCurrentPassword(text)} />
                                        </Item>
                                        <Button style={styles.buttonCont} onPress={() => checkCurrentPassword()} >
                                            <Text style={styles.button}>Submit</Text>
                                        </Button>
                                        <Button style={styles.buttonCont} onPress={() => onCancel()} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                        <Modal visible={showInnerModal}>
                                            <View style={styles.container}>
                                                <Form style={styles.form}>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input placeholder="New Password" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword1(text)} />
                                                    </Item>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input placeholder="New Password" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword2(text)} />
                                                    </Item>
                                                    <Button style={styles.buttonCont} onPress={() => getNewPassword()} >
                                                        <Text style={styles.button}>Confirm</Text>
                                                    </Button>
                                                    <Button style={styles.buttonCont} onPress={() => onCancel()} >
                                                        <Text style={styles.button}>Cancel</Text>
                                                    </Button>
                                                </Form>
                                            </View>
                                        </Modal>
                                    </View>
                                </Form>
                            </View>
                        </Modal>
                    </View>
                </Form>
            </View>
        </View>
    );
}
