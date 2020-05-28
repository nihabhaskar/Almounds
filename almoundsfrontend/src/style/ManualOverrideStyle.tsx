import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexGrow: 1 ,
    backgroundColor: '#fff',
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
    height: "100%",
  },
  label: {
    alignSelf: 'center',
  },
  titleLabel: {
    marginTop: .15 * height,
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Optima",
    fontWeight: "500",
  },
  subTitle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 0.04 * width,
    fontFamily: "Optima",
    fontWeight: "500",
  },
  head: { 
    height: .12 * width, 
    backgroundColor: '#f1f8ff',
    fontFamily: "Optima",
    fontWeight: "500",
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  text: { 
    margin: .005 * height,
    fontSize: 0.25 * .15 * width,
    textAlign: 'center',
    fontFamily: "Optima",
    fontWeight: "500",
    width: "100%",
    alignSelf: 'center',
  },
  btn: { 
    width: .15 * width,
    justifyContent: 'center',
    backgroundColor: '#00BFFF', 
    borderRadius: .004 * height,
    alignSelf: 'center',
  },
  btnText: { 
    textAlign: 'center',
    fontSize: 0.25 * 58,
    fontFamily: "Optima",
    fontWeight: "500",
    alignItems: 'center',
  },
  dividers: {
    height: .0011 * height,
    width: "100%",
    backgroundColor: "#000",
  },
  title: {
    fontWeight: "bold",
    fontFamily: "Optima",
  },
  subtitle: {
    fontFamily: "Optima",
  }
});