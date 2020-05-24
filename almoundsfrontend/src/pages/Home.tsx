import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect, NavigationContainer } from '@react-navigation/native';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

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
        height: (width - (0.03 * width)) / 10, 
    },
    item1: {
        backgroundColor: '#98E700',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10,
    },
    item2: {
        backgroundColor: '#E8C300',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    item3: {
        backgroundColor: '#E97900',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    item4: {
        backgroundColor: '#EB2E00',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    invisible: {
        backgroundColor: '#B3B3B3',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    header: {
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
        fontFamily: 'Quicksand-Bold',
    },
    itemText: {
        color: '#fff',
    },
    headerlabel: {
        fontFamily: 'Quicksand-Bold',
    },
    container: {
        flex: 10,
        marginVertical: 0.04 * width,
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

    // User Information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // Grid Information
    const [gridOptions, setGridOptions] = useState([]);
    const [gridSelected, setGridSelected] = useState(false);
    const [elevators, setElevators] = useState([]);
    const [grid, setGrid] = useState({});
    const [ID, setId] = useState(0);
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);
    const [data, setData] = useState([]);
        
    // Alert if incorrect information
    const createAlert = (title, body) =>
    Alert.alert(
        title, body,
        [
        { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    );

    // Alert if there is an elevator
    const createElevatorAlert = (elevatorId: number, cellId: number) =>
    Alert.alert(
        "There is an elevator at this cell", "Would you like to move the elevator?",
        [
        { text: "Yes", onPress: () => (props.navigation.navigate("Manage Elevators", {screen: "Edit Elevator", params: {elevatorName: elevatorId}})) }, {text: "No", onPress: () => (props.navigation.navigate("Load Info", {id: cellId}))}
        ],
        { cancelable: false }
    );

    // Alert if there is an elevator
    const createElevatorAlertEmpty = (elevatorId: number) =>
    Alert.alert(
        "There is an elevator at this cell", "Would you like to move the elevator?",
        [
            { text: "Yes", onPress: () => (props.navigation.navigate("Manage Elevators", {screen: "Edit Elevator",  params: {elevatorName: elevatorId}})) }, { text: "No", onPress: () => console.log("No pressed") }
        ],
        { cancelable: false }
    );

    // Reload on refocus
    useFocusEffect(
        React.useCallback(() => {
            console.log("UseFocusEffect Statement");
            if (gridSelected == true) {
                loadGrid(ID, cols, rows, findElevators);
            } else {
                findGrids();
            }
        }, [gridSelected])
    )

    // Find elevators within grid 
    async function findElevators() {
        let apiBaseUrl: string = '/api/elevators/getavailableelevators';
        console.log("Finding elevators");
        await api.get(apiBaseUrl)
            .then(function(response) {
                let apiBaseUrl1: string = '/api/grid_cells/findgridcellbyid';
                var tempElevators = [];
                for (let i = 0; i < response.data.elevators.length; i++) {
                    let payload = {
                        params: {
                            id: response.data.elevators[i].grid_cell,
                        }
                    };
                    api.get(apiBaseUrl1, payload)
                        .then(function(response1){
                            if (response1.data.grid_cell.grid == ID) {
                                tempElevators.push({data: response1.data.grid_cell, id: response.data.elevators[i].id});
                                setElevators(tempElevators);
                            }
                        })
                        .catch(function(error){
                            console.log("Cell not here");
                        }
                    );
                }
            })
            .catch(function(error){
                console.log("Oops we got an error");
            }
        );
        console.log("Ending this function")
    }

    // Find all possible grids
    async function findGrids() {
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        await api.get(apiBaseUrl)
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

    // Loading a grid
    async function loadGrid (ID: number, cols: number, rows: number, callback: any) {
        let apiBaseUrl = '/api/grid_cells/findallcellsofgrid';
        let payload = {
            params: {
                grid: ID
            }
        };
        await api.get(apiBaseUrl, payload)
            .then ( function(response) {
                // Adding row labels
                let cells = response.data.grid_cells;
                for (let i = 1; i < rows + 1; i++) {
                    cells.push({id: i, fullness: 5, blocked: true, row: i, col: 0 });
                }
                // Sorting the cells by row and column
                let tempCells = (cells.sort((a, b) => (a.row < b.row) ? -1 : (a.row === b.row && a.col < b.col) ? -1 : 1));
                
                // Adding column labels
                let header = [];
                header.push({key: 0, full:5, blocked: true, label: ""});
                for (let i = 1; i < cols + 1; i++){
                    let colLabel = (String.fromCharCode("A".charCodeAt(0) + i - 1));
                    if (colLabel >= 'I') {
                        colLabel = String.fromCharCode("A".charCodeAt(0) + i)
                    }
                    header.push({key: 0, full: 5, blocked: true, label: colLabel});
                }

                // Set the data for the grid and mark it as selected
                setData(header.concat(tempCells.map((cell) => ({key: cell.id, full: cell.fullness, blocked: cell.is_deleted, label: cell.id}))));
                setGridSelected(true);
                console.log("Found cells");
            })
            .catch ( function(error) {
                console.log("No cells in this grid");
            }
        );
        callback();
    }

    // Choosing a grid from the selection
    async function chooseGrid (value:string, index:number, data: any) {
        // Load the grid using the defined function
        console.log("choose grid")
        loadGrid(data[index].id, data[index].cols, data[index].rows, findElevators);

        // Set the state variables so that we have data about the grid
        setGrid(value);
        setRows(data[index].rows);
        setCols(data[index].cols);
        setId(data[index].id); 
    }

    // Select a cell methods - real cell
    const onSelect = (elevatorId: number, cellId: number, elevator: boolean) => {
        if (!elevator) {
            props.navigation.navigate('Load Info', {id: cellId});
        } else {
            createElevatorAlert(elevatorId, cellId);
        }
    };

    // Select a cell methods - invalid cell
    const onSelectInvalid = () => {
        createAlert("Invalid Stockpile",  "This stockpile does not exist.\nPlease check another.");
    };

    // Select a cell methods - empty cell
    const onSelectEmpty = (elevatorId: number, elevator: boolean) => {
        if (!elevator) {
            createAlert("Empty Stockpile", "This stockpile doesn't currently have any loads.\nPlease check another.");
        } else {
            createElevatorAlertEmpty(elevatorId);
        }
    };

    // View of a cell
    const renderItem = ({item}) => {
        // Setting the color of the cell
        let picker = 
            (item.full == 5 ? (styles.header) : 
            (item.blocked ? (styles.invisible) :
            (item.full == 0 ? (styles.item0) :
            (item.full == 1 ? (styles.item2) :
            (item.full == 2 ? (styles.item2) : 
            (item.full == 3 ? (styles.item3) :
            ((styles.item4))))))));
        // 
        let name = "";
        let elevatorId = 0;
        for (let i = 0; i < elevators.length; i++) {
            if (elevators[i].data.id == item.key) {
                console.log("confused", i, item.key)
                name = "alpha-e-circle-outline";
                elevatorId = elevators[i].id;
            }
        }
        // For row and column labels
        if (item.full == 5) {
            return (
                <View style={picker}>
                    <Text style={styles.headerlabel}>
                        {item.label}
                    </Text>
                </View>
            );
        // Cells that don't exist
        } else if (item.blocked) {
            if (name != "") {
                console.log("el")
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectInvalid()}>
                        <Icon name={name} size={width * 0.07}/>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectInvalid()}>
                    </TouchableOpacity>
                );
            }
        // Cells that are empty
        } else if (item.full == 0) {
            if (name != "") {
                console.log("el")
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectEmpty(elevatorId, true)}>
                        <Icon name={name} size={width * 0.07}/>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectEmpty(1, false)}>
                    </TouchableOpacity>
                );
            }
        // All real cells
        } else {
            if (name != "") {
                console.log("el")
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelect(elevatorId, item.key, true)}>
                        <Icon name={name} size={width * 0.07}/>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelect(1, item.key, false)}>
                    </TouchableOpacity>
                );
            }
        }
    }

    // Render flatlist with picker - no flatlist if the user hasn't selected a grid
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
                        <FlatList data={data} stickyHeaderIndices={[0]} style={styles.container} key={cols} numColumns={cols + 1} renderItem={renderItem}/>
                    </View>
                </View>
            );
        }
    };
}