import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

export const styles = StyleSheet.create({
    drawer: {
        flex:1, 
    },
    bottomSection: {
        marginBottom: 15,
        borderTopWidth: 1,
        borderTopColor: '#f4f4f4',
        borderBottomColor: '#ffffff',
    },
    regularSection: {
        borderTopWidth: 1,
        borderTopColor: '#ffffff',
        borderBottomColor: '#ffffff',
    },
    text: {
        fontFamily: "Optima",
    }
  });