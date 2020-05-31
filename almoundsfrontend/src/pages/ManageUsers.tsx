import React from 'react';
import { Form, Label, Button } from 'native-base';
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
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Bold",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  greenButton: {
    top: "10%",
    width: "100%",
    height: "40%",
    backgroundColor: "#24E056",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
    margin: "1%",
  },
  blueButton: {
    top: "10%",
    width: "100%",
    height: "40%",
    backgroundColor: "#4DC1F7",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
    margin: "1%",
  },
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
buttonRow: {
  width: "90%",
  alignSelf: 'center',
  justifyContent: "flex-end",
},
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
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
  label: {
    alignSelf: 'center',
    width: "104%",
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Quicksand-Bold",
    fontWeight: "500",
    textAlign: 'center',
  }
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
                    <Label style={styles.titleLabel}>{i18n.t('ManageUsers.Header')} </Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.addContainer} onPress={() => onAdd()}>
                            <Text style={styles.button}>{i18n.t('ManageUsers.Add')} </Text>
                        </Button>
                        <Button style={styles.editContainer} onPress={() => onEdit()}>
                            <Text style={styles.button}>{i18n.t('ManageUsers.Edit')} </Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}}