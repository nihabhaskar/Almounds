import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    Logo: {
        width: '75%',
        height: '35%',
        alignSelf: 'center',
    },
    label: {
        alignSelf: 'center',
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
    form: {
        flex: 1,
        backgroundColor: "#ffffff",
        width: "100%",
        alignSelf: 'center',
        position: 'relative'
    },
    button: {
        fontSize: 17,
        fontFamily: "AmericanTypewriter",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    buttonCont: {
        top: 25,
        width: "90%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
    },
    userpassword: {
        flex: 1, 
        alignItems: 'center', 
        maxHeight: "30%", 
        height: "20%", 
        position: 'relative', 
        width: "90%", 
        alignSelf: 'center'
    }
  });