import React, { useState, useCallback } from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Modal, Dimensions, ScrollView, SafeAreaView, RefreshControl } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { Form, Label, Button, Item, Input } from 'native-base';
import { setWorldAlignment } from 'expo/build/AR';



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
    button1: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#000",
        width: "90%",
        left: "4%"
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
    container8: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        marginTop: "15%",
      },
      field: {
        fontWeight: "bold",
        fontFamily: "Quicksand-Medium",
      },
      form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between'
      },
      button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
      },
      buttonCont: {
        marginTop: 20,
        width: "100%",
        backgroundColor: "#A8A8A8",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
      },
      modalText: {
        alignSelf: 'center',
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "bold",
        bottom: "2%",
        textAlign:"center"
      },
      titleLabel: {
        alignSelf: 'center',
        fontSize: 0.10 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        bottom: "5%",
        textAlign: 'center',
      },
      modalLabel: {
        marginTop: "15%",
        alignSelf: 'center',
        fontSize: 0.10 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        bottom: "5%",
        textAlign: 'center'
    
      },
      text: {
        fontFamily: 'Quicksand-Medium',
      }
});

// Main function
export default function ChangeLocation(props) { 
    // Refreshing, Font, and User Information
    const [refreshing, setRefreshing] = React.useState(false);
    const [refreshed, setRefreshed] = React.useState(false);
    const [isLoaded] = useFonts(customFonts);
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // For modal
    const [showModal, setModal] = useState(false);

    const[showModal1, setModal1] = useState(false);


    changeLocaleLanguage(user.language)
    // Grid Information
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ"; 
    const [gridOptions, setGridOptions] = useState([]);
    const [ID, setId] = useState(0);
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);
    const [data, setData] = useState([]);
    const [header, setHeader] = useState([]);
    const [shownCols, setShownCols] = useState(cols);
    const [gridName, setName] = useState("");
    let tempArray = [];
    let gridCell = {};
    let tempHeader = [];
    const [currentCell, setCurrentCell] = useState(null);
    let prevCell = null;


    //let cell = null;
    //const [cell, setCell] = useState(null);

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

    // Alert admin user if there is an elevator on a cell with loads
    const createElevatorAlert = (elevatorId: number, gridCell: object) =>
    Alert.alert(
        "There is an elevator at this cell", "If this elevator is not currently here, please move it.\nYou can also see the information about the load you selected by pressing the second option.",
        [
        { text: "Move Elevator", onPress: () => (props.navigation.navigate("Manage Elevators", {screen: "Edit Elevator", params: {elevatorName: elevatorId}})) }, {text: "See Grid Cell", onPress: () => (props.navigation.navigate("Load Info", {cell: gridCell}))},  
        { text: "Cancel", onPress: () => (console.log("Cancel pressed"))}
        ],
        { cancelable: false }
    );

    // Alert admin user if there is an elevator on an empty cell
    const createElevatorAlertEmpty = (elevatorId: number) =>
    Alert.alert(
        "There is an elevator at this cell", "If this elevator is not currently here, please move it.\nThere is no load here currently.",
        [
            { text: "Move Elevator", onPress: () => (props.navigation.navigate("Manage Elevators", {screen: "Edit Elevator",  params: {elevatorName: elevatorId}})) }, { text: "Cancel", onPress: () => (console.log("Cancel pressed"))}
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
        setName(value);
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
                // made stupid change
                let cells: Array<any> = response.data.grid_cells;
                for (let i = 1; i < rows + 1; i++) {
                    let rowLabel = (String.fromCharCode("A".charCodeAt(0) + i - 1));
                    cells.push({id: rowLabel+rowLabel, algo_fullness: 5, blocked: true, row: i, col: 0 });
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
                tempArray = (tempCells.map((cell) => ({key: cell.id.toString(), label1: cell.row, col: charList[cell.col - 1], id: cell.id, almond: cell.curr_almond, grower: cell.curr_grower, full: cell.algo_fullness, tmeng: cell.fullness, field: cell.curr_field, blocked: cell.is_deleted, handler: cell.curr_handler, shell: cell.inshell ? "Inshell" : "Meats", label: cell.row, elevatorId: 0})));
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
        console.log("setting data")
        setShownCols(cols);
        setHeader(tempHeader);
        setData(tempArray);
    }

    // Find a load
    async function findLoad(cellId) {
        let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
        let payload: object = {
            params: {
                id: cellId,
            }
        }
        await api.get(apiBaseUrl, payload)
            .then( function(response) {
                // Put data into the gridcell to pass to the next page
               // setPrevCell(response.data.grid_cell);
                prevCell = response.data.grid_cell;
                console.log("Grid cell found");
            })
            .catch( function(error) {
                console.log("No grid cell with this ID");
        });
    }

    async function upFull() {
        let apiBaseUrl: string = '/api/grid_cells/decrementalgofullness';
       // Alert.alert("Updating", "Please wait.");

        let payload : object = {
            "id": props.route.params.loadToEdit.cell,
        };

        await api.put(apiBaseUrl, payload)
        .then( function(response) {
            console.log("Fullness was updated.");
        })
        .catch(function(error) {
            console.log("Fullness was not updated.");
            
        })
    }

     // Assign the load to a cell
     async function onAssignment() {
        await findLoad( props.route.params.loadToEdit.cell);
        console.log("load's cell ID");
        console.log(props.route.params.loadToEdit.cell);
         console.log("fullness before");
         console.log(prevCell.algo_fullness);
        await upFull();
        console.log("fullness after");
        console.log(prevCell.algo_fullness);
        
        
        let apiBaseUrl: string = '/api/loads/setcell';
        Alert.alert("Updating", "Please Wait.");

       // console.log(props.route.params.loadToEdit.loadinfo_id);
       // console.log(currentCell.key);

        let payload : object = {
            "load_id": props.route.params.loadToEdit.loadinfo_id,
            "cell_id": currentCell.id,
        };

        await api.put(apiBaseUrl, payload)
        .then( function(response) {
            console.log("Cell was assigned.");
        })
        .catch(function(error) {
            console.log("Cell was not assigned.");
            
        })

        setModal(false);
        setModal1(false);
        props.navigation.navigate("Manual Override");


    }

    // Select a cell methods - real cell
    async function onSelect (realCell) {
        setCurrentCell(realCell);
        console.log("real cell");
        console.log(realCell);
        console.log(props.route.params.loadToEdit.cell);

    if(realCell.id == props.route.params.loadToEdit.cell) {
            console.log("went into stupid statement");
            createAlert("Same Location", "You can’t assign this load to this cell because it is already headed there. Please choose another location.");
            return;
    } 
     else if (realCell.grower != props.route.params.loadToEdit.grower ) {
            console.log("growers");
            console.log(realCell.curr_grower);
            console.log(props.route.params.loadToEdit.grower)
            createAlert("Different Growers", "You cannot add this load to this stockpile because they have different growers.");
            return;
        } else if (realCell.almond != props.route.params.loadToEdit.almond_type ) {
            createAlert("Different Almond Types", "You cannot add this load to this stockpile because they have different almond types.");
            return;
        }
        else {
            setModal(true);
        }

    };

    // Select a cell methods - invalid cell
    const onSelectInvalid = () => {
        createAlert("Invalid Stockpile",  "This stockpile does not exist.\nPlease check another.");
    };

    const onSelectFull = () => {
        createAlert("Stockpile is Full", "This stockpile cannot be assigned another load because it is full.");

    };

   

    async function onSelectEmpty (realCell) {
        console.log("current cell");
        console.log(realCell);
        setCurrentCell(realCell);
        setModal1(true);
    }

   


    // Render a single cell
    const renderItem = ({item}) => {
        

        // Setting the color and style of the cell
        let cellStyle: object = 
            (item.full === 5 ? (styles.header) : 
            (item.blocked ? (styles.invalid) :
            (item.full === 0 ? (styles.full0) :
            (item.full === 1 ? (styles.full2) :
            (item.full === 2 ? (styles.full2) : 
            (item.full === 3 ? (styles.full3) :
            ((styles.full4))))))));

        // Cells that are row labels
        if (item.full ===  5) {
            return (
                <View style={cellStyle}>
                    <Text style={styles.headerlabel}>
                        {item.label}
                    </Text>
                </View>
            );

        // Cells that don't exist
        } else if (item.blocked) {
            if (item.elevatorId != 0) {
                let elevator: number = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelectInvalid()}>
                        <Text style={styles.headerlabel}>
                            {item.elevatorId}
                        </Text>
                    </TouchableOpacity>
                );
            }
            else {
                return (
                <TouchableOpacity style={cellStyle} onPress={() => onSelectInvalid()}>
                </TouchableOpacity>
                );

            }
        // Cells that can be added to
        } else if (item.full != 4 && item.full != 0) {
            if (item.elevatorId != 0) {
                let elevator: number = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
            
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelect(item)}>
                        <Text style={styles.headerlabel}>
                            {item.elevatorId}
                        </Text>
                    </TouchableOpacity>
                );
            }
            else {
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelect(item)}>
                    </TouchableOpacity>
                );
            }
       
        // All full cells
        } else if (item.full === 4) {
            if (item.elevatorId != 0) {
                // Display elevator id (Change later once we have elevator names) if admin
                let elevator: number = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelectFull()}>
                        <Text style={styles.headerlabel}>
                            {item.elevatorId}
                        </Text>
                    </TouchableOpacity>
                );
            }
            else {
                return (
                <TouchableOpacity style={cellStyle} onPress={() => onSelectFull()}>
                </TouchableOpacity>
                )
            }
        // Empty Cells
        } else {
            if (item.elevatorId != 0) {
                let elevator: number = 0;
                if (user.role === "admin") {
                    elevator = item.elevatorId;
                }
            
            return (
                <TouchableOpacity style={cellStyle} onPress={() => onSelectEmpty(item)}>
                    <Text style={styles.headerlabel}>
                            {item.elevatorId}
                    </Text>
                </TouchableOpacity>
            );
            }
            else {
                return (
                    <TouchableOpacity style={cellStyle} onPress={() => onSelectEmpty(item)}>
                    </TouchableOpacity>
                );
            }
            

        }
    }

    // Header/Prompt (Middle section of display)
    function Body1() {
        // If no grid has been selected yet
        if (ID === 0) {
            return (
                <View style={styles.container4}>
                    <Text style={styles.container2}>Please select the grid to place this load in.</Text>
                </View>  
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
                <Header {...props} name="Change Location" type="md-arrow-round-back"/>
                <SafeAreaView style={{flex:1}}>
                    <ScrollView
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                        }
                        stickyHeaderIndices={[2]}>
                        <View style={styles.container1}>
                            <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                        </View>
                        { ID ? <Text style={styles.button1}>Please note that this grid includes all pending loads.</Text> : <Text></Text>}
                        <Body1/>
                        <Body2/>
                    </ScrollView>
                </SafeAreaView>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={{flex: 1}}>
                            <Header {...props} name="Change Location" type="md-arrow-round-back"/>
                            <View style={styles.container8}>
                                <Form style={styles.form}>
                                        <Label style={styles.modalLabel}>Confirm Assignment of Load to Stockpile</Label>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Grower:</Label>
                                            <Input placeholder={currentCell ? currentCell.grower : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Field:</Label>
                                            <Input placeholder={currentCell ? currentCell.field : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Variety:</Label>
                                            <Input placeholder={currentCell ? currentCell.almond : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Fullness:</Label>
                                            <Input placeholder={currentCell ? (currentCell.full * 25) + "%" : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Shell Type:</Label>
                                            <Input  placeholder={currentCell ? currentCell.shell : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Handler:</Label>
                                            <Input  placeholder={currentCell ? currentCell.handler : "You shouldn't be here" } disabled={true} />
                                        </Item>
                                        <Button style={styles.buttonCont} onPress={() => onAssignment()} >
                                            <Text style={styles.button}>Assign Load Here</Text>
                                        </Button>
                                        <Text></Text>
                                        <Button style={styles.buttonCont} onPress={() => setModal(false)} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                </Form>
                            </View>
                        </View>
                    </Modal>
                    <Modal visible={showModal1}>
                        <View style={{flex: 1}}>
                            <Header {...props} name="Change Location" type="md-arrow-round-back"/>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                        <Label style={styles.modalLabel}>Chosen Stockpile is Empty</Label>
                                        <Text style={styles.modalText}>Confirm that you want to assign a load to this stockpile:</Text>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Grid:</Label>
                                            <Input  placeholder={gridName} disabled={true} />
                                        </Item>
                                        <Item style={styles.label} disabled={true}>
                                            <Label style={styles.field}>Grid Cell:</Label>
                                            <Input placeholder={currentCell ? currentCell.col + currentCell.label1 : "You shouldn't be here"} disabled={true} />
                                        </Item>
                                        <Button style={styles.buttonCont} onPress={() => onAssignment()} >
                                            <Text style={styles.button}>Assign Load Here</Text>
                                        </Button>
                                        <Text></Text>
                                        <Button style={styles.buttonCont} onPress={() => setModal1(false)} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                </Form>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>
        );
    };
}