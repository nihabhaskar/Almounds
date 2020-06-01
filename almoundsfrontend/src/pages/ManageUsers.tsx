import React from 'react';
import { Form, Label } from 'native-base';
import { Button } from "react-native-elements";
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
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

export default function ManageUsers(props) {
    //current user information
    const { getCurrUser } = React.useContext(AuthContext);
    const [isLoaded] = useFonts(customFonts);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const onEdit = () => {
        props.navigation.navigate('Edit Users');
    }

    const onAdd = () => {
        props.navigation.navigate('Add User');
    }

    if (!isLoaded) {
        return <AppLoading/>; 
    } else {
        return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('ManageUsers.Header')} type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.title}>{i18n.t('ManageUsers.Header')} </Label>
                    <View style={styles.buttonRow}>
                        <Button title={i18n.t('ManageUsers.Add')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.addButton} onPress={() => onAdd()}/>
                        <Button title={i18n.t('ManageUsers.Edit')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.editButton} onPress={() => onEdit()}/>
                    </View>
                </Form>
            </View>
        </View>
    );
}}