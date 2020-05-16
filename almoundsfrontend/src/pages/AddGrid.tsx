import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import { styles } from '../style/AddGridStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';

export default function AddGrid(props) {
     
    const [location, setLocation] = useState({});
    const [rows, setRows] = useState({});
    const [columns, setColumns] = useState({});

    const onSubmit = () => {
        // TODO: need to be completed for functionality

        props.navigation.navigate('Manage Grids');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Add Grid" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#874c16' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={false}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter New Grid Information</Label>
                    <Item floatingLabel style={styles.label}>
                        <Label>Location</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item floatingLabel style={styles.label}>
                        <Label>Number of Rows</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRows(text)} />
                    </Item>
                    <Item floatingLabel style={styles.label}>
                        <Label>Number of Columns</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumns(text)} />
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