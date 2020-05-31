import React from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Label, Button } from 'native-base';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import { AppLoading } from 'expo';
import i18n, { changeLocaleLanguage } from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    // Add button
    addContainer: {
        top: "10%",
        width: "90%",
        height: "40%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .01 * height,
    },
    // Edit button
    editContainer: {
        top: "10%",
        width: "90%",
        height: "40%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    // Button text
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    form: {
        backgroundColor: "#fff",
        width: "90%",
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        bottom: "50%",
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
    }
});

export default function ManageElevators(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);
    const [isLoaded] = useFonts(customFonts);
    
    const onEdit = () => {
        props.navigation.navigate('Edit Elevators', {elevatorName: ""});
    }

    const onAdd = () => {
        props.navigation.navigate('Add Elevator');
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('ManageElevators.Header')} type="md-menu"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('ManageElevators.Header')}</Label>
                        <View style={styles.buttonRow}>
                            <Button style={styles.addContainer} onPress={() => onAdd()}>
                                <Text style={styles.buttonText}>{i18n.t('ManageElevators.Add_Elevator')}</Text>
                            </Button>
                            <Button style={styles.editContainer} onPress={() => onEdit()}>
                                <Text style={styles.buttonText}>{i18n.t('ManageElevators.Edit_Elevators')}</Text>
                            </Button>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}