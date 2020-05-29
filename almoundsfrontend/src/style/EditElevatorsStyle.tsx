import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      bottom: "48%",
  },
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  buttonCont: {
      top: "70%",
      width: "100%",
      backgroundColor: "#A8A8A8",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: .011 * height,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: '5%',
    width: "100%",
    alignSelf: 'center',
  },
  label: {
    alignSelf: 'center',
    width: "104%",
    fontFamily: "Optima",
  },
  overlay: {
    marginTop:'11%',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
  }, 
  label1: {
    alignSelf: 'center',
    width: "75%",
    textAlign: "center",
    fontSize: 0.06 * width,
    fontFamily: "Optima",
 },
 buttonCont1: {
  marginLeft: 0.009 * width,
  top: '3%',
  left: '.25%',
  width: "90%",
  backgroundColor: "#A8A8A8",
  alignSelf: 'center',
  justifyContent: "center",
  borderRadius: .011 * height,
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

});