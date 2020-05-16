/*import React from 'react';
import {StyleSheet, View, Text, Picker} from 'react-native';
import { Form, Input, Item, Label, Button } from 'native-base';
import { styles } from '../style/EnterFinalWeightStyle';
import Header from '../components/Header';

export default function EnterFinalWeight(props) { 
    return (
        <View style={{flex: 1}}>
        <Header {...props} name="Enter Final Weight" type="md-menu"/>
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Enter Final Weight</Label>
                <Item floatingLabel style={styles.label}>
                    <Label>Final Weight</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setWeight(text)} />
                </Item>
            <View style={styles.buttonRow}>
                <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                    <Text style={styles.button}>Submit</Text>
                </Button>
            </View>
            </Form>
        </View>
    </View>
    );
};
*/
import {StyleSheet, View, Text, Picker} from 'react-native';
import { Form, Input, Item, Label, Button } from 'native-base';
import { styles } from '../style/EnterFinalWeightStyle';
import Header from '../components/Header';
import React, { Component } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component';


//export default function TruckInfo(props) {



export default class ExampleOne extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tableHead: ['Stockpile', 'Huller Ticket', 'Time'],
      tableData: [
        ['120', '123#SCR', '12:00pm'],
        ['56', '345#TYA', '1:31pm'],
        ['30', '782#HKK', '3:30pm'],

      ]
    }

 // default function TruckInfo(props) { }
     
  }

  render() {
    const state = this.state;
    return (
      <View style={styles.container}>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <Label style={styles.titleLabel}>Current Loads</Label>

                <Form style={styles.form}>
                    <Table borderStyle={{borderWidth: 3, borderColor: '#BBB'}}>
                      <Row data={state.tableHead} style={styles.head} textStyle={styles.text}/>
                      <TableWrapper style={styles.wrapper}>
                        <Col data={state.tableTitle} style={styles.title} heightArr={[40,40]} textStyle={styles.text}/>
                        <Rows data={state.tableData} style={styles.row} textStyle={styles.text}/>
                      </TableWrapper>
                    </Table>
                </Form>
           </KeyboardAwareScrollView>
      </View>
    )
  }
}
/*
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  head: { height: 40, backgroundColor: '#f1f8ff' },
  text: { margin: 6 }
});
*/
