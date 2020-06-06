import React, { useState, useCallback } from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, View, TouchableOpacity, FlatList, StyleSheet, Dimensions, ScrollView, SafeAreaView, RefreshControl, Modal } from 'react-native';
import { Button, Text, Form, Label, Item, Input } from 'native-base';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import Spinner from 'react-native-loading-spinner-overlay';
import { showMessage, hideMessage } from "react-native-flash-message";


// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

// Wait for things to reload
function wait(timeout) {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
}

// Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

// Styles throughout the file
const styles = StyleSheet.create({
    // Grid cells
    full0: {
        backgroundColor: '#00E509',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    full2: {
        backgroundColor: '#E8C300',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    full3: {
        backgroundColor: '#E97900',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 10, 
    },
    full4: {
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
    },
    // Dropdown label
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
    },
    overlay: {
        marginTop:'11%',
    },
    // Row/Col headers
    headerlabel: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.045 * width,
    },
    headerlabel1: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.08 * width,
        color: "white"
    },
    // Full screen
    container: {
        marginHorizontal: 0.03 * width,
    },
    // Dropdown menu
    container1: {
        flex: 1,
        width: "60%",
        alignSelf: 'center',
    },
    container6: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    // First prompt
    container2: {
        width: "90%",
        alignSelf: 'center',
        textAlign: 'center',
        fontFamily: 'Quicksand-Medium',
        fontSize: 0.1 * width,
    },
    // Header spacing
    container3: {
        marginHorizontal: 0.03 * width,
    },
    // Wrapper for prompt
    container4: {
        marginTop: .25 * height,
    },
    // Space above header
    container5: {
        marginHorizontal: 0.03 * width,
        borderColor: "#F2F2F2",
        borderTopWidth: 0.03 * height,
    },
    button1: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
        left: "4%"
    },
    mainText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#000",
        width: "90%",
        left: "4%"
    },
    label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Quicksand-Medium",
    },
    buttonCont1: {
        marginLeft: 0.009 * width,
        top: '10%',
        left: '.25%',
        width: "90%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .010 * height,
    },
    buttonCont3: {
        top: "14%",
        left: ".25%",
        width: "90%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .010 * height,
        marginBottom: .011 * height,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    form: {
        backgroundColor: "#fff",
        width: "90%",
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.09 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        bottom: "10%"
    },
    field: {
        fontFamily: "Quicksand-Bold",
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
});

// Main function
export default function MoveElevator(props) { 
    // Refreshing, Font, and User Information
    const [refreshing, setRefreshing] = React.useState(false);
    const [refreshed, setRefreshed] = React.useState(false);
    const [isLoaded] = useFonts(customFonts);
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";

    changeLocaleLanguage(user.language)
    // Grid Information
    const [gridOptions, setGridOptions] = useState([]);
    const [ID, setId] = useState(0);
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);
    const [data, setData] = useState([]);
    const [header, setHeader] = useState([]);
    const [shownCols, setShownCols] = useState(cols);
    const [modal, setModal] = useState(false);
    const [currentCell, setCurrentCell] = useState(null)
    const [spinner, setSpinner] = useState(false);
    let tempArray = [];
    let tempHeader = [];
    let realElevator = props.route.params.elevatorName;
   
    // Refreshing Logic
    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        // Trigger re-render
        setRefreshed(!refreshed);
        wait(2000).then(() => setRefreshing(false));
    }, [refreshing, refreshed])
        
    // Generic Alert (OK Button only)
    const createAlert = (title:string , body:string) =>
    Alert.alert(
        title, body,
        [
        { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    );

    // Alert admin user if there is an elevator on an empty cell
    const createElevatorAlertEmpty = (elevatorId: number) =>
    Alert.alert(
        "Invalid placement of the elevator", "There is already another elevator at this cell",
        [
            { text: "Ok", onPress: () => console.log("Ok pressed") }, { text: "Cancel", onPress: () => (console.log("Cancel pressed"))}
        ],
        { cancelable: false }
    );

    // Reload grid cells if grid selected or grids if not on refocus
    useFocusEffect(
        useCallback(() => {
            console.log("Reloading");
            if (ID != 0) {
                tempHeader=[];
                loadGrid(ID, cols, rows, findElevators);
            } else {
                findGrids();
            }
        }, [refreshed, ID])
    )

    // Find all possible grids
    async function findGrids() {
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        await api.get(apiBaseUrl)
            .then(function(response) {
                let newGridOptions: Array<any> = [];
                for (let i = 0; i < response.data.grids.length; i++) {
                    newGridOptions.push({value: response.data.grids[i].location, rows: response.data.grids[i].rows, cols: response.data.grids[i].columns, id: response.data.grids[i].id});
                }
                setGridOptions(newGridOptions);
                console.log("Found grids");
                if (ID === 0) {
                    console.log(props.route.params.gridId);
                    setCols(newGridOptions[props.route.params.gridId - 1].cols)
                    setRows(newGridOptions[props.route.params.gridId - 1].rows)
                    setId(newGridOptions[props.route.params.gridId - 1].id)
                }
            })
            .catch(function(error) {
                console.log("No existing grids");
            }
        );
    }

    // Get information about chosen grid
    async function chooseGrid (value:string, index:number, data: any) {
        console.log("Choose Grid Statement");
        // Set the fields of a grid which causes re-render
        setCols(data[index].cols);
        setRows(data[index].rows);
        setId(data[index].id); 
    }

    // Load a specific grid
    async function loadGrid (ID: number, cols: number, rows: number, callback: any) {
        let apiBaseUrl: string = '/api/grid_cells/findallcellsofgrid';
        let payload: object = {
            params: {
                grid: ID
            }
        };
        await api.get(apiBaseUrl, payload)
            .then (function(response) {
                // Adding row labels to data
                let cells: Array<any> = response.data.grid_cells;
                for (let i = 1; i < rows + 1; i++) {
                    let rowLabel = (String.fromCharCode("A".charCodeAt(0) + i - 1));
                    cells.push({id: rowLabel+rowLabel, fullness: 5, blocked: true, row: i, col: 0 });
                }

                // Sorting the cells by row and column
                let tempCells: Array<any> = (cells.sort((a, b) => (a.row < b.row) ? -1 : (a.row === b.row && a.col < b.col) ? -1 : 1));
                
                // Adding column labels into separate data set
                tempHeader.push({key: 0, full:5, blocked: true, label: "", elevatorId: 0});
                for (let i = 1; i < cols + 1; i++){
                    let colLabel = String.fromCharCode("A".charCodeAt(0) + i - 1);
                    if (colLabel >= 'I') {
                        colLabel = String.fromCharCode("A".charCodeAt(0) + i)
                    }
                    tempHeader.push({key: colLabel, full: 5, blocked: true, label: colLabel, elevatorId: 0});
                }

                // Setting the data for the grid to reduce latency in flatlist
                tempArray = (tempCells.map((cell) => ({key: cell.id, full: cell.fullness, blocked: cell.is_invalid, label: cell.row, col: charList[cell.col - 1], elevatorId: 0, grid: cell.grid})));
                console.log("Found cells");
            })
            .catch (function(error) {
                console.log("No cells in this grid");
            }
        );
        // Finding elevators
        callback(ID, cols, rows);
    }

    // Find elevators within grid 
    async function findElevators(ID: number, cols: number, rows: number) {
        // Finding all elevators
        let apiBaseUrl: string = '/api/elevators/getelevators';
        await api.get(apiBaseUrl)
            .then(async function(response) {
                console.log("Finding elevators");
                // See if any of the elevators are in this grid
                let apiBaseUrl1: string = '/api/grid_cells/findgridcellbyid';
                for (let i = 0; i < response.data.elevators.length; i++) {
                    let payload: object = {
                        params: {
                            id: response.data.elevators[i].grid_cell,
                        }
                    };
                    await api.get(apiBaseUrl1, payload)
                        .then(function(response1) {
                            // If any of the elevators are in this grid, find their index
                            if (response1.data.grid_cell.grid === ID) {
                                console.log("Found an elevator in grid");
                                let elevatorCell: number = tempArray.findIndex(function(item) {
                                    return parseInt(item.key, 10) === response1.data.grid_cell.id
                                })
                                // Assign the elevator to the cell
                                tempArray[elevatorCell].elevatorId = response.data.elevators[i].id;
                            }
                        })
                        .catch(function(error){
                            console.log("Didn't find cell for elevator");
                        }
                    );
                }
            })
            .catch(function(error){
                console.log("Didn't find any elevators");
            }
        );
        // Set the data to trigger the re-render of the flatlist
        setShownCols(cols);
        setHeader(tempHeader);
        setData(tempArray);
    }
    
    // Select a cell methods - real cell
    async function onSelect (elevatorId: number, realCell) {
        // If there is no elevator (or not an admin), simply navigate
        console.log(elevatorId)
        if (elevatorId === 0 && realElevator.is_available ) {
            setCurrentCell(realCell);
            setModal(true);
        } else if (!realElevator.is_available) {
            createAlert("Disabled Elevator", "You need to re-enable this elevator to move it")
        } else if (elevatorId == realElevator.id){ 
            createAlert("Already Here", "The elevator already is placed at this location");
        } else {
            createElevatorAlertEmpty(elevatorId);
        }
    };

    const onDisableClick = () => {
        createAlert("Invalid Cell", "Only place elevators on valid cells.")
    }

    // Render a single cell
    const renderItem = ({item}) => {
        // Setting the color and style of the cell
        let cellStyle: object = 
            (item.full === 5 ? (styles.header) : 
            (item.blocked ? (styles.invalid) :
            (item.full === 0 ? (styles.full0) :
            (item.full === 1 ? (styles.full2) :
            (item.full === 2 ? (styles.full3) : 
            (item.full === 3 ? (styles.full3) :
            ((styles.full4))))))));

        // Cells that are row labels
        if (item.full === 5) {
            return (
                <View style={cellStyle}>
                    <Text style={styles.headerlabel}>
                        {item.label}
                    </Text>
                </View>
            );
        } else {
            if (item.elevatorId != 0) {
                // Display elevator id (Change later once we have elevator names) if admin
                let elevator: number = item.elevatorId;
                if (item.elevatorId == realElevator.id) {
                    return (
                        <TouchableOpacity style={cellStyle} onPress={() => onSelect(elevator, item)}>
                            <Text style={styles.headerlabel1}>
                                {item.elevatorId}
                            </Text>
                        </TouchableOpacity>
                    );
                } else {
                    return (
                        <TouchableOpacity style={cellStyle} onPress={() => onSelect(elevator, item)}>
                            <Text style={styles.headerlabel}>
                                {item.elevatorId}
                            </Text>
                        </TouchableOpacity>
                    );
                }
            } else if (item.blocked) {
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onDisableClick()}>
                    </TouchableOpacity>
                );
            } else {
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelect(0, item)}>
                    </TouchableOpacity>
                );
            }
        }
    }

    const changeLocation = async () => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/elevators/moveelevator'
        let payload : object = {
            "grid_cell": currentCell.key,
            "id": realElevator.id
        };
        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Elevator is updated");
            })
            .catch(function(error) {
                console.log("Elevator is not updated");
            })
        showMessage({
                message: "Move Success",
                description: "Moved Elevator " + realElevator.value +  " to " + currentCell.col + currentCell.label,
                type: "success"
        });
        props.navigation.navigate("Edit Elevators", {elevatorUpdate: realElevator, elevatorName: realElevator.id});
    }
    // Header/Prompt (Middle section of display)
    function Body1() {
        // If no grid has been selected yet
        if (ID === 0) {
            return (
                <Text></Text>
            )
        // Otherwise
        } else {
            return (
                <View style={styles.container3}>
                    <FlatList data={header} keyExtractor={item => item.key} style={styles.container5} key={shownCols} numColumns={shownCols + 1} renderItem={renderItem}/>
                </View>
            );
        }
    }

    // None/Flatlist (Bottom section of display)
    function Body2() {
        // If no grid has been selected yet
        if (ID === 0) {
            return (<></>);
        // Otherwise
        } else {
            return (
                <View style={styles.container}>
                    <FlatList initialNumToRender={150} data={data} keyExtractor={item => item.key} style={styles.container} key={shownCols} numColumns={shownCols + 1} renderItem={renderItem}/>
                </View>
            );
        }
    }

    // Render load screen while loading font, otherwise render a refreshable scrollview
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Move Elevator" type="md-arrow-round-back"/>
                <SafeAreaView style={{flex:1}}>
                    <ScrollView
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        stickyHeaderIndices={[2]}>
                        <View style={styles.container1}>
                            <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' value={gridOptions[props.route.params.gridId - 1] ? gridOptions[props.route.params.gridId - 1].value : ""} data={gridOptions} onChangeText={chooseGrid} />
                            
                        </View>
                        <Text style={styles.mainText}>Pick the location you would like to move elevator {props.route.params.elevatorName.value}</Text>
                        <Body1/>
                        <Body2/>
                    </ScrollView>
                </SafeAreaView>
                <View>
                    <Modal visible={modal}>
                        <View style={styles.container6}>
                            <Spinner
                                visible={spinner}
                                textContent={'Placing...'}
                                textStyle={styles.spinnerTextStyle}
                            />
                            <Form style={styles.form}>
                                <View style={styles.buttonRow}>
                                    <Label style={styles.titleLabel}>Confirm Elevator Placement</Label>
                                    <Item style={styles.label} disabled={true}>
                                        <Label style={styles.field}>Elevator Name:</Label>
                                        <Input placeholder={realElevator ? realElevator.value : "None"} disabled={true} />
                                    </Item>
                                    <Item style={styles.label} disabled={true}>
                                        <Label style={styles.field}>Grid Location:</Label>
                                        <Input placeholder={gridOptions[ID - 1] ? gridOptions[ID - 1].value : "None"} disabled={true} />
                                    </Item>
                                    <Item style={styles.label} disabled={true}>
                                        <Label style={styles.field}>Grid Cell:</Label>
                                        <Input placeholder={currentCell ? currentCell.col + currentCell.label : "None"} disabled={true} />
                                    </Item>
                                    <Button style={styles.buttonCont1} onPress={() => changeLocation()} >
                                        <Text style={styles.button1}>Confirm</Text>
                                    </Button>
                                    <Button style={styles.buttonCont3} onPress={() => setModal(false)} >
                                        <Text style={styles.button1}>Cancel</Text>
                                    </Button>
                                </View>
                            </Form>
                        </View>
                    </Modal>
                </View>
            </View>
        );
    };
}