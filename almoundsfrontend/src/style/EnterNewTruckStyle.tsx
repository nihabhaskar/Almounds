import { StyleSheet } from 'react-native';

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
      justifyContent: 'space-between'
  },
  button: {
    fontSize: 17,
    fontFamily: "AmericanTypewriter",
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
      borderRadius: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    width: "100%",
    alignSelf: 'center',
  },
  label: {
    alignSelf: 'center',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 40,
    fontFamily: "AmericanTypewriter",
    fontWeight: "500",
  }
});