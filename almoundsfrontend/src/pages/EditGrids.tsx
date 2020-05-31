import React, { useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useFonts } from '@use-expo/font';
import { Form, Label, Button, Text } from 'native-base';
import { View, Alert, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf'

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  buttonCont: {
      top: "70%",
      width: "100%",
      backgroundColor: "#A8A8A8",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: .011 * height,
  },
  buttonRow: {
    flexDirection: 'row',
    width: "100%",
    alignSelf: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      bottom: "50%",
  },
  label: {
    alignSelf: 'center',
    width: "104%",
    fontFamily: "Quicksand-Medium",
  },
  overlay: {
    marginTop:'11%',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Quicksand-Bold",
    textAlign: 'center',
  },
  confirmContainer: {
    top: "70%",
    width: "100%",
    backgroundColor: "#24E056",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
},
});

export default function EditGrids(props) {
    const [isLoaded] = useFonts(customFonts);
    const [grid, setGrid] = useState("");
    const [allGrids, setAllGrids] = useState([])

    useFocusEffect(
        React.useCallback(() => {
        let newgrids = []
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        api.get(apiBaseUrl)
        .then(
            function(response) {
                for (var i = 0; i < response.data.grids.length; i++) {
                    newgrids.push({value: response.data.grids[i].location, rows: response.data.grids[i].rows, cols: response.data.grids[i].columns, id: response.data.grids[i].id})
                }
                setAllGrids(newgrids.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())))
                setGrid("");
            }
        ).catch(
            function(error) {
                setAllGrids([]);
                setGrid("");
            }
        )
    }, []))

    const createAlert = () =>
    Alert.alert(
        "No Grid Selected",
        "Please select a grid in order to edit one!",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    async function onConfirm() {
        if (grid === "") {
            createAlert();
            return;
        }
        let apiBaseUrl: string = '/api/grids/getgrid';
        api.get(apiBaseUrl, {
            params: {
                location: grid
            }
        })
        .then(function(response) {
            props.navigation.navigate('Edit Grid', {grid: response.data.grid})
        })
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Edit Grids" type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>Choose Grid to Edit</Label>
                        <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} value={grid} label='Grid Selection' data={allGrids} onChangeText={(value) => setGrid(value)} />
                        <View style={styles.buttonRow}>
                            <Button style={styles.confirmContainer} onPress={() => onConfirm()} >
                                <Text style={styles.button}>Confirm</Text>
                            </Button>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}