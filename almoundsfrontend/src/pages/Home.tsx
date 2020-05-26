import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions, ScrollView, SafeAreaView, RefreshControl } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
//import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

function wait(timeout) {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
  }

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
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
    invalid: {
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
        marginLeft: 1,
        marginRight: 1,
        height: (width - (0.03 * width)) / 10, 
        fontFamily: 'Quicksand-Bold',
    },
    headerlabel: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.045 * width,
    },
    container: {
        flex: 10,
        marginHorizontal: 0.03 * width,
    },
    container6: {
        //paddingTop: 30,
        marginHorizontal: 0.03 * width,
        borderColor: "#F2F2F2",
        borderTopWidth: 0.03 * height,
    },
    container7: {
        marginHorizontal: 0.03 * width,
    },
    container4: {
        flex: 1,
        justifyContent: 'center',
        marginTop: .25 * height,
    },
    container1: {
        flex: 1,
        width: "60%",
        alignSelf: 'center',
    },
    container2: {
        width: "90%",
        alignSelf: 'center',
        textAlign: 'center',
        fontFamily: 'Quicksand-Medium',
        fontSize: 0.1 * width,
    },
});

export default function Home(props) { 
    // Refreshing logic
    const [refreshing, setRefreshing] = React.useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
  
        wait(2000).then(() => setRefreshing(false));
    }, [refreshing])

    // Font
    const [isLoaded] = useFonts(customFonts);

    // User Information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // Grid Information
    const [gridOptions, setGridOptions] = useState([]);
    const [gridSelected, setGridSelected] = useState(false);
    const [ID, setId] = useState(0);
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);
    const [data, setData] = useState([]);
    const [header, setHeader] = useState([]);
    const [cell, setCell] = useState({});
    let tempArray = [];
    let gridCell = {}
        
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
            if (gridSelected) {
                loadGrid(ID, cols, rows, findElevators);
            } else {
                findGrids();
            }
        }, [gridSelected, refreshing])
    )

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

    // Choosing a grid from the selection
    async function chooseGrid (value:string, index:number, data: any) {
        // Load the grid using the defined function
        console.log("Starting ChooseGrid")
        setRows(data[index].rows);
        setCols(data[index].cols);
        setId(data[index].id); 
        
        // Set the state variables so that we have data about the grid
        if (gridSelected) {
            loadGrid(data[index].id, data[index].cols, data[index].rows, findElevators);
        } else {
            setGridSelected(true);
        }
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
                    let rowLabel = (String.fromCharCode("A".charCodeAt(0) + i - 1));
                    cells.push({id: rowLabel+rowLabel, fullness: 5, blocked: true, row: i, col: 0 });
                }
                // Sorting the cells by row and column
                let tempCells = (cells.sort((a, b) => (a.row < b.row) ? -1 : (a.row === b.row && a.col < b.col) ? -1 : 1));
                
                // Adding column labels
                let header = [];
                header.push({key: 0, full:5, blocked: true, label: "", elevatorId: 0});
                for (let i = 1; i < cols + 1; i++){
                    let colLabel = (String.fromCharCode("A".charCodeAt(0) + i - 1));
                    if (colLabel >= 'I') {
                        colLabel = String.fromCharCode("A".charCodeAt(0) + i)
                    }
                    header.push({key: colLabel, full: 5, blocked: true, label: colLabel, elevatorId: 0});
                }
                setHeader(header);
                // Set the data for the grid and mark it as selected
                tempArray = (tempCells.map((cell) => ({key: cell.id.toString(), full: cell.fullness, blocked: cell.is_deleted, label: cell.row, elevatorId: 0})));
                console.log("Found cells");
            })
            .catch ( function(error) {
                console.log("No cells in this grid");
            }
        );
        callback();
    }

    // Find elevators within grid 
    async function findElevators() {
        let apiBaseUrl: string = '/api/elevators/getavailableelevators';
        console.log("Finding elevators");
        await api.get(apiBaseUrl)
            .then(async function(response) {
                let apiBaseUrl1: string = '/api/grid_cells/findgridcellbyid';
                //Try separating into two functions
                for (let i = 0; i < response.data.elevators.length; i++) {
                    let payload = {
                        params: {
                            id: response.data.elevators[i].grid_cell,
                        }
                    };
                    await api.get(apiBaseUrl1, payload)
                        .then(function(response1) {
                            if (response1.data.grid_cell.grid === ID) {
                                let elevatorCell = tempArray.findIndex(function(item) {
                                    return parseInt(item.key, 10) === response1.data.grid_cell.id
                                })
                                tempArray[elevatorCell].elevatorId = response.data.elevators[i].id;
                            }
                        })
                        .catch(function(error){
                            console.log("Didn't find the cell");
                        }
                    );
                }
            })
            .catch(function(error){
                console.log("Oops we got an error");
            }
        );
        setData(tempArray);
    }

    // Find a load
    async function findLoad(cellId) {
        let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
        let payload = {
            params: {
                id: cellId,
            }
        }
        await api.get(apiBaseUrl, payload)
            .then( function(response) {
                gridCell = response.data.grid_cell;
                console.log("Grid cell found");
            })
            .catch( function(error) {
                console.log("There is something seriously wrong lol");
        });
    }
    
    // Select a cell methods - real cell
    async function onSelect (elevatorId: number, cellId: number, elevator: boolean) {
        if (!elevator) {
            await findLoad(cellId);
            props.navigation.navigate('Load Info', {cell: gridCell});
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
            (item.blocked ? (styles.invalid) :
            (item.full == 0 ? (styles.item0) :
            (item.full == 1 ? (styles.item2) :
            (item.full == 2 ? (styles.item2) : 
            (item.full == 3 ? (styles.item3) :
            ((styles.item4))))))));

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
            return (
                <TouchableOpacity style={picker} onPress={() => onSelectInvalid()}>
                </TouchableOpacity>
            );
        // Cells that are empty
        } else if (item.full == 0) {
            if (item.elevatorId != 0) {
                let elevator = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectEmpty(elevator, true)}>
                        <Text style={styles.headerlabel}>
                            {item.elevatorId}
                        </Text>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelectEmpty(0, false)}>
                    </TouchableOpacity>
                );
            }
        // All real cells
        } else {
            if (item.elevatorId != 0) {
                let elevator = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelect(elevator, item.key, true)}>
                        <Text style={styles.headerlabel}>
                            {item.elevatorId}
                        </Text>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={picker} onPress={() => onSelect(0, item.key, false)}>
                    </TouchableOpacity>
                );
            }
        }
    }

    function Body1() {
        if (!gridSelected) {
            return (
                <View style={styles.container4}>
                    <Text style={styles.container2}>Hi, {user.first_name}!{"\n"}Please select a grid to proceed!</Text>
                </View>  
            )
        } else {
            return (
                <View style={styles.container7}>
                    <FlatList data={header} keyExtractor={item => item.key} style={styles.container6} key={cols} numColumns={cols + 1} renderItem={renderItem}/>
                </View>
            );
        }
    }

    function Body2() {
        if (!gridSelected) {
            return (<></>);
        } else {
            return (
                <View style={styles.container}>
                    <FlatList initialNumToRender={150} data={data} keyExtractor={item => item.key} style={styles.container} key={cols} numColumns={cols + 1} renderItem={renderItem}/>
                </View>
            );
        }
    }
    // Render flatlist with picker - no flatlist if the user hasn't selected a grid
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Home" type="md-menu"/>
                <SafeAreaView style={{flex:1}}>
                    <ScrollView
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        stickyHeaderIndices={[1]}>
                        <View style={styles.container1}>
                            <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                        </View>
                        <Body1/>
                        <Body2/>
                    </ScrollView>
                </SafeAreaView>
            </View>
        );
    };
}