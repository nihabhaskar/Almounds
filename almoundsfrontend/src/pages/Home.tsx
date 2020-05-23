import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions } from 'react-native';
import { AuthContext } from '../navigation/context';
import { Dropdown } from 'react-native-material-dropdown';
import { useFocusEffect } from '@react-navigation/native';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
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
    item0: {
        backgroundColor: '#00E509',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    item1: {
        backgroundColor: '#98E700',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    item2: {
        backgroundColor: '#E8C300',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    item3: {
        backgroundColor: '#E97900',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    item4: {
        backgroundColor: '#EB2E00',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    invisible: {
        backgroundColor: '#B3B3B3',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
    },
    header: {
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, // approximate a square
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
        flex: 1,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
        justifyContent: 'center',
        textAlign: 'center',
        marginBottom: 0.2 * height,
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
        textAlign: 'center',
        fontFamily: 'Quicksand-Medium',
        fontSize: 0.1 * width,
    }
});

export default function Home(props) { 
    // Font
    const [isLoaded] = useFonts(customFonts);
    
    // Alert if incorrect information
    const createAlert = (title, body) =>
    Alert.alert(
        title, body,
        [
        { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    );

    // User Information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // Grid Information
    const [gridOptions, setGridOptions] = useState([]);
    const [gridSelected, setGridSelected] = useState(false);
    const [gridCells, setGridCells] = useState([]);
    const [grid, setGrid] = useState({});
    const [gridName, setGridName] = useState('');
    const [ID, setId] = useState(0);
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);
    const [data, setData] = useState([]);

    useFocusEffect(
        React.useCallback(() => {
            if (gridSelected == true) {
                let apiBaseUrl = '/api/grid_cells/findallcellsofgrid';
                let payload = {
                    params: {
                        grid: ID
                    }
                };
                api.get(apiBaseUrl, payload)
                    .then ( function(response) {
                        console.log("Found cells");
                        let tempCells = ((response.data.grid_cells).sort((a, b) => (a.row < b.row) ? -1 : (a.row === b.row && a.col < b.col) ? -1 : 1));
                        setGridCells(tempCells);
                        let header = []
                        for (let i = 1; i < cols + 1; i++){
                            header.push({key: parseInt("" + 0 + i), full: 5, blocked: true })
                        }
                        setData(header.concat(tempCells.map((cell) => ({key: cell.id, full: cell.fullness, blocked: cell.is_deleted}))));
                        setGridSelected(true);
                    })
                    .catch ( function(error) {
                        console.log("No cells in this grid");
                    }
                );
            } else {
                let apiBaseUrl: string = '/api/grids/getallactivegrids';
                api.get(apiBaseUrl)
                    .then( function(response) {
                        let newGridOptions = [];
                        for (let i = 0; i < response.data.grids.length; i++) {
                            newGridOptions.push({value: response.data.grids[i].location, rows: response.data.grids[i].rows, cols: response.data.grids[i].columns, id: response.data.grids[i].id});
                        }
                        setGridOptions(newGridOptions);
                        console.log("Found grids");
                    })
                    .catch(function(error) {
                        console.log("No existing grids");
                    }
                );
            }
        }, [gridSelected, cols])
    )

    // Choosing a grid from the selection
    async function chooseGrid (value, index, data) {
        setGrid(value);
        setRows(data[index].rows);
        setCols(data[index].cols);
        setId(data[index].id); 
        let payload = {
            params: {
                grid: data[index].id
            }
        }
        let apiBaseUrl = '/api/grid_cells/findallcellsofgrid';
        await api.get(apiBaseUrl, payload)
            .then ( function(response) {
                console.log("Found cells");
                let tempCells = ((response.data.grid_cells).sort((a, b) => (a.row < b.row) ? -1 : (a.row === b.row && a.col < b.col) ? -1 : 1));
                setGridCells(tempCells);
                let header = []
                for (let i = 1; i < data[index].cols + 1; i++){
                    header.push({key: parseInt("" + 0 + i), full: 5, blocked: true })
                }
                setData(header.concat(tempCells.map((cell) => ({key: cell.id, full: cell.fullness, blocked: cell.is_deleted}))));
                setGridSelected(true);
            })
            .catch ( function(error) {
                console.log("No cells in this grid");
            }
        );
    }

    const onSelect = (cellId) => {
        props.navigation.navigate('Load Info', {id: cellId});
    };

    const onSelectInvalid = () => {
        createAlert("Invalid Stockpile",  "This stockpile does not exist.\nPlease check another.");
    };

    const onSelectEmpty = () => {
        createAlert("Empty Stockpile", "This stockpile doesn't currently have any loads.\nPlease check another.");
    };

    const renderItem = ({item}) => {
        let picker = (item.full == 5 ? (styles.header) : 
            (item.blocked ? (styles.invisible) :
            (item.full == 0 ? (styles.item0) :
            (item.full == 1 || item.full == 2 ? (styles.item2) :  
            (item.full == 3 ? (styles.item3) :
            ((styles.item4)))))) 
        );
        if (item.full == 5) {
            return (
                <View style={picker}>
                    <Text>
                        A
                    </Text>
                </View>
            );
        } else if (item.blocked) {
            return <TouchableOpacity style={picker} onPress={() => onSelectInvalid()}></TouchableOpacity>
        } else if (item.full == 0) {
            return <TouchableOpacity style={picker} onPress={() => onSelectEmpty()}></TouchableOpacity>
        } else {
            return (
                <TouchableOpacity style={picker} onPress={() => onSelect(item.key)}></TouchableOpacity>
            );
        }
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        if (!gridSelected) {
            return (
            <View style={{flex: 1}}>
                <Header {...props} name="Home" type="md-menu"/>
                <View style={styles.container1}>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                </View>
                <View style={styles.container4}>
                    <Text style={styles.container2}>Hi, {user.first_name}!{"\n"}Please select a grid to proceed!</Text>
                </View>  
            </View>
            );
        } else {
            return (
                <View style={{flex: 1}}>
                    <Header {...props} name="Home" type="md-menu"/>
                    <View style={styles.container1}>
                        <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                    </View>
                    <View style={styles.container}>
                        <FlatList data={data} stickyHeaderIndices={[0]} style={styles.container} key={cols} numColumns={cols} renderItem={renderItem}/>
                    </View>
                </View>
            );
        }
    };
}