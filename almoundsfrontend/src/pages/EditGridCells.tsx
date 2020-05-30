import React, {useState, useEffect, useRef} from 'react';
import { useFonts } from '@use-expo/font';
import {ActivityIndicator} from 'react-native-paper';
import { View, Text, TouchableOpacity, FlatList, Alert, Modal, SafeAreaView, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Button } from 'native-base';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf';

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
    // Confirm button
    confirmContainer: {
        top: '5%',
        width: "80%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .03 * height,
    },
    // Cancel button
    cancelContainer: {
        top: "2%",
        width: "80%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    spinner: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    overlayspinner: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        opacity:.3,
        flex: 1,
        width:'100%',
        height:'100%',
        backgroundColor: 'black',
    },
    overlayspinnerblank: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        flex: 1,
        width:'100%',
        height:'100%',
    },
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Bold",
        fontSize: 0.045 * width,
        textAlign: 'center',
        
    },
    enabled: {
        backgroundColor: '#24E056',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 1,
        flex: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    disabled: {
        backgroundColor: '#808080',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 1,
        flex: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    // Button text
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
    // Full screen
    container: {
        marginHorizontal: 0.03 * width,
    },
    // Dropdown menu
    container1: {
        flex: 1,
        width: "90%",
        alignSelf: 'center',
        textAlign: 'center',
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
        flex: 1,
        justifyContent: 'center',
        //marginTop: .25 * height,
    },
    // Space above header
    container5: {
        marginHorizontal: 0.03 * width,
        borderColor: "#F2F2F2",
        borderTopWidth: 0.03 * height,
    },
    label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Optima",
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
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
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
    // Row/Col headers
    headerlabel: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.045 * width,
    },
  });


let disabledCells = [];
export default function EditGridCells(props) { 
    const [isLoaded] = useFonts(customFonts);
    const [modal, setModal] = useState(false);
    const [name, setName] = useState(props.route.params.name)
    const [rows, setRows] = useState(props.route.params.rows);
    const [cols, setCols] = useState(props.route.params.cols);
    const [data, setData] = useState([]);
    const [header, setHeader] = useState([]);
    const [disabled, setDisabled] = useState(0);
    const [loading, setLoading] = useState(false);
    let grid = null;
    let tempData = [];
    let tempHeader = [];

    const createAlert = () =>
    Alert.alert(
      "Cancel Creation of " + name,
      "Are you sure you don't want to create this grid? None of this information will be saved if you click yes.",
      [
        { text: "Yes", onPress: () => props.navigation.navigate("Manage Grids") }, { text: "No", onPress: () => console.log("Did not want to cancel") }
      ],
      { cancelable: false }
    );

    useEffect(() => {
        console.log("useeffect")
        tempHeader.push({key:'0', label: ''})
        for (let i = 1; i < cols + 1; i++) {
            tempHeader.push({key:String(i), label: String.fromCharCode("A".charCodeAt(0) + i - 1)})
        }
    
        for (let i = 1; i < rows+1; i++) {
            for (let j = 0; j < cols + 1; j++) {
                if (j == 0) {
                    tempData.push({key:String('') + i + j, label: i, enabled: true, row: 0, col: 0})
                } else {
                    tempData.push({key:String('') + i + j, label: '', enabled: true, row: i, col: j})
                }
            }
        }

        setData(tempData);
        setHeader(tempHeader);
    }, []);

    function onSelect(item) {
        tempData = data.slice();
        let cell = tempData.findIndex(function(truecell) {
            return truecell.key == item.key
        })
        if (tempData[cell].enabled) {
            disabledCells.push(tempData[cell]);
        } else {
            let disabledcell = disabledCells.findIndex(function(truecell) {
                return truecell.key == item.key
            })
            disabledCells.splice(disabledcell, 1);
        }
        tempData[cell].enabled = !(tempData[cell].enabled);
        setData(tempData);
    } 
    
    const renderItem = ({item}) => {
        if (item.label === '') {
            let picker = (item.enabled? (styles.enabled) : (styles.disabled))
            return (
                <TouchableOpacity style={picker} onPress={() => onSelect(item)}>
                </TouchableOpacity>
            );
        } else {
           return (
            <View style={styles.header}>
                <Text style={styles.headerlabel}>
                    {item.label}
                </Text>
            </View>
           );
        }
    };

    const renderHeaderItem = ({item}) => {
        return (
            <View style={styles.header}>
                <Text style={styles.headerlabel}>
                    {item.label}
                </Text>
            </View>
        );
    }

    const cancelGrid = () => {
        createAlert();
    }
    function onClick() {
        setLoading(true);
        createGrid();
    }
    async function createGrid() {
        
        let apiBaseUrl: string = '/api/grids/creategrid';
        let payload : object = {
            "columns": cols,
            "rows": rows,
            "location": name,
            "cells": (rows * cols),
        };
        await api.post(apiBaseUrl, payload)
            .then(async function() {
                let apiGridUrl: string = '/api/grids/getgrid';
                let gridPayload: object = {
                    params: {
                        location: name,
                    }
                }
                await api.get(apiGridUrl, gridPayload)
                    .then(function(response) {
                        grid = response.data.grid
                    })
                    .catch(function(){
                        console.log("Could not retrieve the grid just created")
                    });
            })
            .catch(function() {
                console.log("Could not add the grid")
            });
            console.log(grid)
            if (grid !== null) {
                // Some kind of loading symbol here
                for (let i = 1; i <= rows; i++) {
                    for(let j = 1; j <= cols; j++) {
                        let apiCellUrl: string = '/api/grid_cells/addgridcell';
                        let cellPayload : object = {
                            "grid": grid.id,
                            "col": j,
                            "row": i,
                        };
                        await api.post(apiCellUrl, cellPayload)
                        .then(function() {
                        })
                        .catch(function () {
                            console.log("Could not create this grid cell");
                        });
                    }  
                }
                for (let i = 0; i < disabledCells.length; i++) {
                    let fakecell = null;
                    let apiDisabledUrl: string = '/api/grid_cells/findgridcellbylocation';
                    let disabledPayload: object = {
                        params: {
                            row: disabledCells[i].row,
                            col: disabledCells[i].col,
                            grid: grid.id,
                        }
                    }
                    await api.get(apiDisabledUrl, disabledPayload)
                    .then(async function(response) {
                        fakecell = response.data.grid_cell;
                        let apiDeleteUrl: string = '/api/grid_cells/deletegridcell';
                        let deletePayload: object = {
                            "id": fakecell.id,
                        }
                        await api.put(apiDeleteUrl, deletePayload)
                        .then(function(response) {
                            console.log("Marked this cell as deleted")
                        })
                        .catch(function() {
                            console.log("Something went wrong");
                        })
                    })
                    .catch(function() {
                        console.log("Didn't find one of the cells to disable");
                    });
                }
            }
        props.navigation.navigate("Manage Grids");
        setLoading(false);
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grid Cells" type="md-arrow-round-back"/>
            <SafeAreaView style={{flex: 1}}>
                <ScrollView style={{flex: .80}} stickyHeaderIndices={[1]}>
                    <View style={styles.container1}>
                        <Text style={styles.label}>Disable any cells that do not exist in the {name} Grid by clicking on them. If you have made a mistake, you can click again to reenable that cell.</Text>
                    </View>
                    <View style={styles.container3}>
                        <FlatList data={header} keyExtractor={item => item.key} 
                            style={styles.container5} renderItem={renderHeaderItem} key={cols} numColumns={cols + 1}/>
                    </View>
                    <View style={styles.container}>
                        <FlatList data={data} keyExtractor={item => item.key} 
                            style={styles.container} renderItem={renderItem} key={cols} numColumns={cols + 1}/>
                    </View>
                </ScrollView>
                <View style={{flex: .2}}>
                    <Button style={styles.confirmContainer} onPress={() => setModal(true)} >
                        <Text style={styles.buttonText}>Confirm Grid</Text>
                    </Button>
                    <Button style={styles.cancelContainer} onPress={() => cancelGrid()} >
                        <Text style={styles.buttonText}>Cancel</Text>
                    </Button>
                </View>
                <Modal visible={modal}>
                    <View style={styles.container4}>
                        <Text style={styles.label1}>Are you sure you would like to create the {name} Grid?{"\n"}This grid will have {rows} rows and {cols} cols with {disabledCells.length} disabled cells.</Text>
                        <Button style={styles.buttonContModal} onPress={() => onClick()} >
                            <Text style={styles.buttonModal}>Add {name}</Text>
                        </Button>
                        <Text></Text>
                        <Button style={styles.buttonContModal} onPress={() => setModal(false)} >
                            <Text style={styles.buttonModal}>Cancel Creation</Text>
                        </Button>
                        <View style={styles.overlayspinner}>
                            <ActivityIndicator style={styles.spinner} animating={loading} size="large" color="#0000ff" /> 
                        </View>
                    </View>
                </Modal>

            </SafeAreaView>       
        </View>
    );
};

/*
    const onSubmit = async () => {
        setConfirmButton(true);
        Alert.alert("Grid is updating", "Please Wait");
        let apiBaseUrl: string = '/api/grids/editgriddimensions';
        let payload : object = {
            "cells": grid.cells,
            "columns": grid.columns,
            "rows": grid.rows,
            "location": grid.location
        };

        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Grid is updated");
            })
            .catch(function(error) {
                console.log("Grid is not updated");
            })

        var i = 0;
        let apiCellUrl: string = '/api/grid_cells/deletegridcell';
        let apiRestoreUrl: string = 'api/grid_cells/restoregridcell'
        for (i = 0; i < deleteCell.length; i++) {
            if (deleteCell[i].is_deleted) {
                let cellPayload: object = {
                    "id": deleteCell[i].id
                }
                await api.put(apiCellUrl, cellPayload)
                .then( function(response) {
                    console.log("Grid Cell is deleted");
                })
                .catch(function(error) {
                    console.log("Grid Cell failed to delete");
                })
            }
        }
        for (i = 0; i < restoreCell.length; i++) {
            if (!restoreCell[i].is_deleted) {
                let cellPayload: object = {
                    "id": restoreCell[i].id
                }
                await api.put(apiRestoreUrl, cellPayload)
                .then( function(response) {
                    console.log("Grid Cell is restored");
                })
                .catch(function(error) {
                    console.log("Grid Cell failed to restore");
                })
            }
        }
        props.navigation.navigate("Manage Grids")
    }

    const closeSubmitModal = () => {
        setConfirmButton(false);
        setModal(false);
    }

    const closeDeleteModal = () => {
        setDeleteButton(false);
        setModal(false);
    }
*/

/*
    const onSelect = (item) => {
        let cellToRestore = restoreCell
        let cellToDelete = deleteCell;
        setGridsCells(gridCells.filter(function(cells) {
            if (cells.id === item.id) {
                if (cells.is_deleted) {
                    cells.is_deleted = false;
                    grid.cells = grid.cells + 1;
                    currentGrid(grid)
                    if ((deleteCell.find(element => element === cells)) === undefined) {
                        cellToRestore.push(cells);
                    } 
                } else {
                    if (cells.fullness !== 0) {
                        createAlert();
                    } else {
                        cells.is_deleted = true;
                        grid.cells = grid.cells - 1;
                        currentGrid(grid)
                        if ((restoreCell.find(element => element === cells)) === undefined) {
                            cellToDelete.push(cells);
                        }
                    }
                }
                return cells;
            } else {
                return cells;
            }
        }));
        setDeleteCell(cellToDelete); 
        setRestoreCell(cellToRestore);
    };

    const cancelGrid = () => {
        if (props.route.params.screenFrom === "addgrid") {
            setDeleteModal(true);
        } else {
            props.navigation.navigate("Edit Grid", {gridToEdit: props.route.params.currentGrid})
        }
    }

    const onDelete = async () => {
        setDeleteButton(true);
        Alert.alert("Grid is deleting", "Please Wait");
        let apiBaseUrl: string = '/api/grids/deletegrid'    
        let payload : object = {
            "location": grid.location
        };
        await api.put(apiBaseUrl, payload)
            .then( async function(response) {
                let apiDeleteUrl: string = '/api/grid_cells/deleteallcellsofgrid'
                let deletePayload : object = {
                    "grid": grid.id
                };
                await api.put(apiDeleteUrl, deletePayload)
                .then(function() {
                    console.log("deleted grid cells");
                })
                .catch(function() {
                    console.log("didn't delete cells");
                })
                console.log("Grid is deleted");
            })
            .catch(function(error) {
                console.log("Grid is not deleted");
            })
        props.navigation.navigate("Manage Grids")
    } */