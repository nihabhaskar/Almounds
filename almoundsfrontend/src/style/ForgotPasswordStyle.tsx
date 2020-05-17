import { StyleSheet, Dimensions } from 'react-native';
let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

export const styles = StyleSheet.create({
    
    lock: {
        width: '20%',
        height: '12%',
        alignSelf: 'center',
        marginBottom:'6%',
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
    fieldbox: {
        flex: 1, 
        alignItems: 'center', 
        maxHeight: "25%", 
        height: "10%", 
        position: 'relative', 
        width: "90%", 
        alignSelf: 'center',
    },
    form: {
        flex: 1,
        backgroundColor: "#ffffff",
        width: "100%",
        height: "100%",
        alignSelf: 'center',
        position: 'relative',
    },
    label: {
        textShadowColor: 'white',
        textShadowOffset: {width: -1, height: 1},
        textShadowRadius: 4,
        fontSize: 0.07 * width,
        fontFamily: "Optima",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#000",
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Optima",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    button: {
        top: 0.05 * height,
        width: "50%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius : 10,
    },
    cancelbutton: {
        top: 0.06 * height,
        width: "50%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius : 10,
    },
    label2: {
        fontSize: 0.05 * width,
        fontFamily: "Optima-Bold",
        top: "20%",
    },
    input: {
        fontFamily: "Optima",
    },
    buttonView: {
        alignItems: 'center', 
        position: 'relative', 
        width: "100%",
    },
    formView: {
        position: 'absolute',
        width: "95%",
    },

  });