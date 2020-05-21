import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

export const styles = StyleSheet.create({
    Logo: {
        width: '80%',
        height: '40%',
        alignSelf: 'center',
    },
    label: {
        alignSelf: 'center'
    },
    innerlabel: {
        fontFamily: 'Quicksand-Bold'
    },
    input: {
        fontFamily: 'Quicksand-Light'
    },
    backgroundImage:{
        flex: 1,
        width: '100%',
        height: '100%',
        justifyContent: "center",
        alignItems: "center",
        opacity: 1
    },
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    useForm: {
        position: 'absolute', 
        width: "95%"
    },
    buttonView: {
        alignItems: 'center', 
        position: 'relative', 
        width: "100%"
    },
    form: {
        flex: 1,
        backgroundColor: "#ffffff",
        width: "100%",
        alignSelf: 'center',
        position: 'relative'
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Light",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    buttonCont: {
        top: .027 * height,
        width: "90%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        left: .025 * width
    },
    passButton: {
        top: .04 * height,
        width: "90%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        left: .025 * width
    },
    userpassword: {
        flex: 1, 
        alignItems: 'center', 
        maxHeight: "35%", 
        height: "20%", 
        position: 'relative', 
        width: "90%", 
        alignSelf: 'center'
    }
  });