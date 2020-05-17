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
    top: "10%",
    width: "100%",
    height: "40%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
    margin: "1%",
  },
  buttonRow: {
    flexDirection: 'column',
    width: "100%",
    alignSelf: 'center',
    justifyContent: "space-between",
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: "50%",
  },
  label: {
    alignSelf: 'center',
    width: "104%",
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.11 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    textAlign: 'center',
  }
});