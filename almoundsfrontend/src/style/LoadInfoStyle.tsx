import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  button1: {
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
    width: "90%",
  },
  buttonCont: {
    top: "10%",
    width: "100%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  buttonCont1: {
    top: "10%",
    width: "80%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    alignSelf: 'center',
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  field: {
    fontWeight: "bold",
    fontFamily: "Optima",
  },
  form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      justifyContent: 'space-between'
  },
  label: {
    alignSelf: 'center',
    width: "103%",
  },
  label1: {
    alignSelf: 'center',
    width: "75%",
    textAlign: "center",
    fontSize: 0.06 * width,
    fontFamily: "Optima",
  },
  text: {
    fontFamily: 'Optima',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    bottom: "5%",
  },
});