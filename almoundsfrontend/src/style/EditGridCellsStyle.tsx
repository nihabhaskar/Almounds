import { StyleSheet, Dimensions } from 'react-native';

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

export const styles = StyleSheet.create({
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Optima-Bold",
        fontSize: 0.045 * width,
        
    },
    button1: {
        fontSize: 0.05 * width,
        fontFamily: "Optima",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
      },
    buttonCont: {
        width: "50%",
        flexDirection: 'row',
        justifyContent: 'space-between',
        bottom: "10%"
    },
    buttonCont1: {
        marginLeft: 0.009 * width,
        left:"7%",
        width: "90%",
        backgroundColor: "#A8A8A8",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .011 * height,
    },
    item0: {
        backgroundColor: '#808080',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 1,
        flex: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    item1: {
        backgroundColor: '#15C60C',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 1,
        flex: 1,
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
    item5: {
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    container: {
        flex: 1,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
    },
    container2: {
        flex: 1,
        marginVertical: 0.03 * width,
        marginBottom: 0.15 * width,
    },
    label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Optima",
    },
    container1: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
      },
    buttonContModal: {
        top: "10%",
        width: "80%",
        backgroundColor: "#A8A8A8",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .011 * height,
    },
    buttonModal: {
        fontSize: 0.05 * width,
        fontFamily: "Optima",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
  });