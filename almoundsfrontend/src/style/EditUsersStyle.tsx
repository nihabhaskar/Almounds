import { StyleSheet, Dimensions } from 'react-native';

let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Optima",
    },
    text: {
        fontFamily: 'Optima',
    },
    seperator: {
        height: .0011 * height,
        width: "100%",
        backgroundColor: "#000",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    item: {
      padding: 10,
      fontSize: 18,
      height: 44,
    }
});