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
  field: {
    fontWeight: "bold",
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
    position: 'absolute',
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
    width: "100%",
    alignSelf: 'center',
  },
  field: {
    fontWeight: "bold",
  },
  input: {
    alignSelf: 'center',
    height: '20%',
  },
  label: {
    alignSelf: 'center',
    width: '100%',
    height: '12%',
  },
  label1: {
    marginTop: 0.03 * height,
    alignSelf: 'center',
    width: "100%",
  },
  label2: {
    alignSelf: 'center',
    width: "100%",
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