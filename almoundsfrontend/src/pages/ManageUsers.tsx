import React from 'react';
import { Form, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/ManageUsersStyle';

export default function ManageUsers(props) {
    const onEdit = () => {
        props.navigation.navigate('Edit Users');
    }

    const onAdd = () => {
        props.navigation.navigate('Add User');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Users" type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Manage Users</Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()}>
                            <Text style={styles.button}>Add User</Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()}>
                            <Text style={styles.button}>Edit Users</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}