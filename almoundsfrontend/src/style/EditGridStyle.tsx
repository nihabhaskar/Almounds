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
    fontFamily: "Optima",
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
    position: 'absolute',
    bottom: "35%",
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
    top:"5%",
    flexDirection: 'row',
    width: "100%",
    alignSelf: 'center',
  },
  label: {
    alignSelf: 'flex-end',
    width: "100%",
  },
  text: {
    fontFamily: 'Optima',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
    textAlign: 'center',
    bottom: "5%",
  }
});