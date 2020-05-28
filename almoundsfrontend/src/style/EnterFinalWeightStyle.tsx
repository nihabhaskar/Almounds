import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    marginTop: "15%",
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
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  buttonCont: {
    marginTop: 20,
    width: "100%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  modalText: {
    alignSelf: 'center',
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "bold",
    bottom: "2%"
  },
  label: {
    alignSelf: 'center',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.10 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    bottom: "5%",
    textAlign: 'center',
  },
  modalLabel: {
    marginTop: "15%",
    alignSelf: 'center',
    fontSize: 0.10 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    bottom: "5%",
    textAlign: 'center'

  },
  text: {
    fontFamily: 'Optima',
  }
});