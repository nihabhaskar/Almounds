import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    //alignItems: 'center',
    justifyContent: 'center',
    //padding: 5, 
    //paddingTop: 70
  },

  head: { height: 40, backgroundColor: '#fff' },


  text: { margin: 6,
          fontFamily: "Optima",
          fontWeight: "500",
          alignSelf: 'center'
  },
  form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      //top:"20%",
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
  label: {
    alignSelf: 'center',
    width: "104%",
  },
  titleLabel: {
    alignSelf: 'center',
    bottom:"30%",
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
  }
});