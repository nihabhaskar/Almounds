import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

export const styles = StyleSheet.create({
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Optima",
      },
      form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        bottom: "50%",
    },
      overlay: {
        marginTop:'11%',
      },
    item1: {
        backgroundColor: '#15C60C',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
      },
    item2: {
        backgroundColor: '#F8C80F',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
        },
    item3: {
        backgroundColor: '#F8820F',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
        },
    item4: {
        backgroundColor: '#F22019',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
        },
    itemInvisible: {
        backgroundColor: 'transparent',
      },
      itemText: {
        color: '#fff',
      },
      container: {
        flex: 10,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
      },
      container4: {
        flex: 10,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
        justifyContent: 'center',
      },
      container1: {
        flex: 1,
        width: "60%",
        alignSelf: 'center',
      },
      container2: {
        flex: 1,
        width: "90%",
        justifyContent: 'center',
        alignSelf: 'center',
        fontFamily: 'Optima',
        fontSize: 0.1 * width,
      }
  });
