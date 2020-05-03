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
      top: 25,
      backgroundColor: "#A8A8A8",
      justifyContent: "center",
      borderRadius: 10,
  },
  RowInput: {
    flex: 1, 
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center"
  },
  label: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 40,
    fontFamily: "AmericanTypewriter",
    fontWeight: "500",
  }, 
  checkboxContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  checkbox: {
    alignSelf: "center",
  }
});