import React from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Label } from 'native-base';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Button } from 'react-native-elements';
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
    addButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    editButton: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "7%",
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    title: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        marginBottom: 0.05 * height,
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
        top: "20%",
    },
});

export default function ManageGrids(props) {
    //current user information
    const [isLoaded] = useFonts(customFonts);
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const onEdit = () => {
        props.navigation.navigate('Edit Grids');
    }

    const onAdd = () => {
        props.navigation.navigate('Add Grid');
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('ManageGrids.Header')} type="md-menu"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.title}>{i18n.t('ManageGrids.Header')}</Label>
                        <View style={styles.buttonRow}>
                            <Button title={i18n.t('ManageGrids.Add')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.addButton} onPress={() => onAdd()}/>
                            <Button title={i18n.t('ManageGrids.Edit')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.editButton} onPress={() => onEdit()}/>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}