import React from 'react';
import { Form, Label, Button } from 'native-base';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  buttonCont: {
    top: "10%",
    width: "100%",
    height: "40%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
    margin: "1%",
  },
  buttonRow: {
    flexDirection: 'column',
    width: "100%",
    alignSelf: 'center',
    justifyContent: "space-between",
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
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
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
                            <Button style={styles.buttonCont} onPress={() => onAdd()}>
                                <Text style={styles.button}>{i18n.t('ManageElevators.Add_Elevator')}</Text>
                            </Button>
                            <Button style={styles.buttonCont} onPress={() => onEdit()}>
                                <Text style={styles.button}>{i18n.t('ManageElevators.Edit_Elevators')}</Text>
                            </Button>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}