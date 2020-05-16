import React from 'react';
import { Form, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import { styles } from '../style/ManageGridsStyle';
import Header from '../components/Header';

export default function ManageGrids(props) {

    const onEdit = () => {
        props.navigation.navigate('Edit Grids');
    }

    const onAdd = () => {
        props.navigation.navigate('Add Grid');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Grids" type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Manage Grids</Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()} >
                            <Text style={styles.button}>Add Grid</Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()} >
                            <Text style={styles.button}>Edit Grids</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}