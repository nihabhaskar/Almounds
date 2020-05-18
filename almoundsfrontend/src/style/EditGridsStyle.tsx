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
    width: "100%",
    alignSelf: 'center',
  },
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
      bottom: "50%",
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
  }
});