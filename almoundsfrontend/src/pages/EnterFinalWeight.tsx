import React, { useState } from 'react';
import { Alert, View, Text, StyleSheet, Dimensions } from 'react-native';
import { useFonts } from '@use-expo/font';
import Header from '../components/Header';
import { Form } from 'native-base';
import { Button } from 'react-native-elements';
import { AppLoading } from 'expo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import Spinner from 'react-native-loading-spinner-overlay';
import { showMessage, hideMessage } from "react-native-flash-message";
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

//Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      marginTop: "25%",
    },
    field: {
      fontWeight: "bold",
      fontFamily: "Quicksand-Bold",
    },
    buttonText: {
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Bold",
      textAlign: 'center',
      color: "#FFFFFF",
  },
    form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      justifyContent: 'space-between'
    },
    input: {
      alignSelf: 'flex-end',
      marginTop: "4.05%",
      justifyContent: 'center',
      width: "100%",
      backgroundColor: "#FFFFFF",
      flex: 1,
  },
    button: {
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      alignItems: 'center',
      textAlign: 'center',
      color: "#fff",
    },
    buttonCont: {
      marginTop: 20,
      width: "100%",
      backgroundColor: "#A8A8A8",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: .011 * height,
    },
    modalText: {
      alignSelf: 'center',
      fontSize: 0.075 * width,
      fontFamily: "Quicksand-Bold",
      fontWeight: "bold",
      bottom: "2%"
    },
    label: {
      alignSelf: 'center',
    },
    helper: {
      alignSelf: 'flex-end',
      justifyContent: 'center',
      width: "100%",
      backgroundColor: "#FFFFFF",
      marginTop: "1%",
      flex: 1,
      fontFamily: "Quicksand-Medium"
    },
    titleLabel: {
      alignSelf: 'center',
      fontSize: 0.10 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      bottom: "5%",
      textAlign: 'center',
    },
    modalLabel: {
      marginTop: "15%",
      alignSelf: 'center',
      fontSize: 0.10 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      bottom: "5%",
      textAlign: 'center'

    },
    submitContainer: {
      width: "90%",
      height: "30%",
      backgroundColor: "#24E056",
      alignSelf: 'center',
      justifyContent: "center",
      borderRadius: .02 * height,
      marginTop: .02 * height,
  },
  disabledContainer: {
      width: "90%",
      height: "30%",
      backgroundColor: "#B3B3B3",
      alignSelf: 'center',
      justifyContent: "center",
      borderRadius: .02 * height,
      marginTop: .02 * height,
  },
    buttonCont1: {
      top: "2%",
      width: "90%",
      height: "22.5%",
      backgroundColor: "#24E056",
      flexDirection: "row",
      alignSelf: 'center',
      justifyContent: "center",
      borderRadius: .02 * height,
      marginBottom: .02 * height,
  },
  
  // Edit button
  buttonCont2: {
      top: "2%",
      bottom: "50%",
      width: "90%",
      height: "22.5%",
      backgroundColor: "#E03024",
      flexDirection: "row",
      alignSelf: 'center',
      justifyContent: "center",
      borderRadius: .02 * height,
      marginBottom: .02 * height,
  },
  spinnerTextStyle: {
    color: '#FFF',
    fontFamily: 'Quicksand-Medium',
  },
  submitButton: {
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
  width: '90%',
  alignSelf: 'center',
},
    text: {
      fontFamily: 'Quicksand-Medium',
    }

    });

    const theme = {
      ...DefaultTheme,
      colors: { 
          primary: 'black' 
      },
      roundness: 0.02 * height,
      fonts: { 
          regular: { 
              fontFamily: 'Quicksand-Medium' 
          }
      }
  }


let weightString = "";
export default function EnterFinalWeight(props) { 
    
    const [isLoaded] = useFonts(customFonts);
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [showModal, setModal] = useState(false);
    const [firstWeight, setFirstWeight] = useState(true)
    const [nothingChanged, setNothingChanged] = useState(true);
    const [weightError, setWeightError] = useState(true)
    const [weight, setWeight] = useState('');
    const [spinner, setSpinner] = useState(false);
    
    // For language
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language)

 
    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "Okay.", onPress: () => alerted() }
      ],
      { cancelable: false }
    );

    const alerted = () => {
        console.log("OK Pressed");
        setModal(false);
    }


    

    const enterName = (text: string) => {
      setWeight(text);
      setFirstWeight(false);
      setNothingChanged(false);
  }

  function hasErrorWeight(weight: string) {
    if (firstWeight) {
        return false;
    } else {
        if (weight == "") {
            weightString=i18n.t('EnterFinalWeight.MissingWeight');
            return true;
        }
        if (isNaN(parseInt(weight, 10))) {
            weightString=i18n.t('EnterFinalWeight.WeightNumber');
            return true;
        }
        if (props.route.params.loadToEdit.initial_weight <= parseFloat(weight)) {
            weightString=i18n.t('EnterFinalWeight.GreaterThan');
            return true;
        }
        return false;
    }
}


    async function update_load () {
        setSpinner(true)

        let apiBaseUrl: string = '/api/loads/enterfinweight';

        let payload : object = {
            "id": props.route.params.loadToEdit.loadinfo_id,
            "final_weight": parseFloat(weight),
        };

        await api.put(apiBaseUrl, payload)
        .then( function(response) {
            console.log("Weight was updated.");
        })
        .catch(function(error) {
            console.log("Weight was not updated.");        
        })

        setSpinner(false)


        props.navigation.navigate('Current Loads');
        showMessage({
          message: i18n.t('EnterFinalWeight.UpdateSuccess'),
          description: i18n.t('EnterFinalWeight.Message1') + props.route.params.loadToEdit.huller_ticket + i18n.t('EnterFinalWeight.Message2'),
          type: "success"
      });
    }


    if (!isLoaded) {
      return <AppLoading/>
    } else {
      return (
          <View style={{flex: 1}}>
              <Header {...props} name={i18n.t('EnterFinalWeight.Title')} type="md-arrow-round-back"/>
              <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
              <View style={styles.container}>
              <Spinner
                    visible={spinner}
                    textContent={i18n.t('EnterFinalWeight.Updating')}
                    textStyle={styles.spinnerTextStyle}
                  />
                  <Form style={styles.form}>
                      <Text style={styles.modalText}>{i18n.t('EnterFinalWeight.HullerTicket')} {hullerTicket}</Text>
                          <TextInput
                                label={i18n.t('EnterFinalWeight.FinalWeight')}
                                  mode={'outlined'}
                                  value={weight}
                                  error={hasErrorWeight(weight)}
                                  style={styles.input}
                                  keyboardType={'numeric'}
                                  theme={theme}
                                  onChangeText={text => enterName(text)}/>
                          <HelperText
                                    type="error"
                                    visible={hasErrorWeight(weight)}
                                    style={styles.helper}
                                    theme={theme}
                                    >
                                {weightString}
                          </HelperText>  
                          <Button title={i18n.t("AddGrid.Submit")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.submitButton} disabledStyle={styles.disabledButton} disabledTitleStyle={styles.buttonText} disabled={nothingChanged || hasErrorWeight(weight) || firstWeight} onPress={() => update_load()}/>
                  </Form>
              </View>
              </KeyboardAwareScrollView>
          </View>
      );
  };
};
