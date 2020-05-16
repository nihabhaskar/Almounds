import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import { styles } from '../style/AddElevatorStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';

export default function AddElevator(props) {

    const [name, setName] = useState("");
    const [row, setRow] = useState("");
    const [column, setColumn] = useState("");

    const onSubmit = () => {
        // TODO: need to be completed for functionality

        props.navigation.navigate('Manage Elevators');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Add Elevator" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#874c16' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={false}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter Elevator Information</Label>
                    <Item floatingLabel style={styles.label}>
                        <Label>Name</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item floatingLabel style={styles.label}>
                        <Label>Grid Row Location (i.e. 1, 2, 3, etc.)</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRow(text)} />
                    </Item>
                    <Item floatingLabel style={styles.label}>
                        <Label>Grid Column Location (i.e. 1, 2, 3, etc.)</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumn(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onSubmit()} >
                            <Text style={styles.button}>Submit</Text>
                        </Button>
                    </View>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}