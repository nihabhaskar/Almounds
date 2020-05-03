import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    
    lock: {
        width: 100,
        height: 100,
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
        borderRadius: 5,
    },
    label: {
        textShadowColor: 'white',
        textShadowOffset: {width: -1, height: 1},
        textShadowRadius: 4,
        fontSize: 30,
        fontFamily: "AmericanTypewriter",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#000",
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
        width: "50%",
        backgroundColor: "#00BFFF",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius : 10,
    },
    label2: {
        fontSize: 20,
        fontFamily: "AmericanTypewriter",
        paddingLeft: 5,
        top: "20%",
    },

  });