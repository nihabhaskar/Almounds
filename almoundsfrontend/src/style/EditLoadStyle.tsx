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
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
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
    top: "2%",
    width: "100%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  buttonRow: {
    top: "2%",
    width: "100%",
    alignSelf: 'center',
    marginBottom: "20%",
  },
  field: {
    fontWeight: "bold",
    fontFamily: "Optima",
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
  language: {
    paddingLeft: 0.04 * width,
    fontFamily: "Optima",
  },
  label1: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    width: "100%",
  },
  label2: {
    alignSelf: 'flex-end',
    width: "100%",
    fontFamily: "Optima",
  },
  overlay: {
    marginTop:'11%',
  },
  outer: {
    flexDirection: 'row',
    paddingTop: '2%',
  },
  pane: {
    width: '50%',
  },
  text: {
    fontFamily: "Optima",
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
  },
  modalText: {
    alignSelf: 'center',
    fontSize: 0.05 * width,
    fontFamily: "Optima",
    fontWeight: "bold",
    bottom: "2%"
  },
  text2: {
    fontFamily: "Optima",
    color: "#D3D3D8",
  },
  field2: {
    fontWeight: "bold",
    fontFamily: "Optima",
    color: "#D3D3D8",
  },
  modalLabel: {
    marginTop: "15%",
    alignSelf: 'center',
    fontSize: 0.10 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    bottom: "5%"
  },
});