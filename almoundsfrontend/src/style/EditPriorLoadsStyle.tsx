import { StyleSheet, Dimensions } from 'react-native';
import { Subtitle } from 'native-base';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexGrow: 1 ,
    backgroundColor: '#fff',
  },
  dividers: {
    height: .0011 * height,
    width: "100%",
    backgroundColor: "#000",
  },
  title: {
    fontWeight: "bold",
    fontFamily: "Optima",
  },
  subtitle: {
    fontFamily: "Optima",
  }
});