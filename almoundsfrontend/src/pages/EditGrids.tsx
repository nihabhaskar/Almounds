import React, { useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useFonts } from '@use-expo/font';
import { Form, Label, Text } from 'native-base';
import { Button } from 'react-native-elements';
import { View, Alert, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import api from '../conf'
import i18n, {changeLocaleLanguage} from '../locales/translations';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
    confirmButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },   
    disabledButton: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "7%",
        alignSelf: 'center',
        width: '85%',
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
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
    container1: {
        flex: 1,
        width: '80%',
        alignSelf: 'center',
    },
    label: {
        alignSelf: 'center',
        width: "100%",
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
        marginLeft: 0.009 * width,
        top: '12%',
        left: '2%',
        width: "90%",
        height:"22%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height
    },
});

export default function EditGrids(props) {
    const [isLoaded] = useFonts(customFonts);
    const [grid, setGrid] = useState("");
    const [allGrids, setAllGrids] = useState([])
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    changeLocaleLanguage(user.language)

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
        i18n.t('EditGrids.NoGrid'),
        i18n.t('EditGrids.Select'),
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
        .catch(function() {
            console.log("This shouldn't happen");
        })
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditGrids.EditGrids')} type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('EditGrids.Choose')}</Label>
                        <View style={styles.container1}>
                            <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} value={grid} label={i18n.t('EditGrids.GridSelection')} data={allGrids} onChangeText={(value) => setGrid(value)} />
                        </View>
                        <Button title={i18n.t('EditGrids.Confirm')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.confirmButton} disabledTitleStyle={styles.buttonText} disabledStyle={styles.disabledButton} disabled={grid==""} onPress={() => onConfirm()}/>
                    </Form>
                </View>
            </View>
        );
    }
}