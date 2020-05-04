import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { StyleSheet, View, Text, Modal} from 'react-native';
import { styles } from '../style/UserSettingsStyle';

export default function UserSettings({navigation}) {

    const [name, setName] = useState("");
    const [language, setLanguage] = useState("");
    const [isSelected, setSelection] = useState(false);
    const [showModal, setModal] = useState(false);
    const [showInnerModal, setInnerModal] = useState(false);

    const onSubmit = (event) => {
        // TODO: need to be completed for functionality and show home page
    }

    const changePassword = (event) => {
        // TODO: need to be completed for functionality and hide modal

    }

    const checkCurrentPassword = (event) => {
        // TODO: need to be completed for functionality amd show Modal

    }

    // TODO: change onPress to create functionality
    return (
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>User Settings</Label>
                <Text></Text>
                <Text></Text>
                <View style={styles.RowInput}>
                    <Item FloatingLabel style={styles.label} disabled={true}>
                        <Label>Name:</Label>
                        <Input placeholder="Name Query" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                </View>
                <View style={styles.RowInput}>
                    <Item FloatingLabel style={styles.label} disabled={true}>
                        <Label style={styles.label}>Language:</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                    </Item>
                    <ListItem>
                    <CheckBox checked={isSelected} onPress={() => setSelection(!isSelected)} color="#00BFFF"/>
                        <Body>
                            <Label>    Spanish</Label>
                        </Body>
                    </ListItem>
                    <ListItem>
                        <CheckBox checked={!isSelected} onPress={() => setSelection(!isSelected)} color="#00BFFF"/>
                        <Body>
                            <Label>    English</Label>
                        </Body>
                    </ListItem>
                </View>
                <Button style={styles.buttonCont} onPress={() => setModal(true)} >
                        <Text style={styles.button}>Change Password</Text>
                </Button>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View style={styles.RowInput}>
                                    <Item FloatingLabel style={styles.label} disabled={true}>
                                        <Label>Current Password</Label>
                                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                                    </Item>
                                    <Button style={styles.buttonCont} onPress={() => setInnerModal(true)} >
                                        <Text style={styles.button}>Submit</Text>
                                    </Button>
                                    <Modal visible={showInnerModal}>
                                        <View style={styles.container}>
                                            <Form style={styles.form}>
                                                <Item FloatingLabel style={styles.label} disabled={true}>
                                                    <Label>New Password</Label>
                                                    <Input placeholder="at least 6 characters." returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                                                </Item>
                                                <Text></Text>
                                                <Item FloatingLabel style={styles.label} disabled={true}>
                                                    <Label>New Password</Label>
                                                    <Input placeholder="Please enter again." returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                                                </Item>
                                                <Button style={styles.buttonCont} onPress={() => setInnerModal(false)} >
                                                    <Text style={styles.button}>Confirm</Text>
                                                </Button>
                                                <Text></Text>
                                                <Button style={styles.buttonCont} onPress={() => setInnerModal(false)} >
                                                    <Text style={styles.button}>Go Back</Text>
                                                </Button>
                                            </Form>
                                        </View>
                                    </Modal>
                                </View>
                                <Text></Text>
                                <Button style={styles.buttonCont} onPress={() => setModal(false)} >
                                    <Text style={styles.button}>Cancel</Text>
                                </Button>
                            </Form>
                        </View>
                    </Modal>
                </View>
                <Text></Text>
                <Button style={styles.buttonCont} onPress={() => {navigation.navigate('Home')}} >
                        <Text style={styles.button}>Update</Text>
                </Button>
            </Form>
        </View>
    );
}
