import React, {useState, useEffect, useRef} from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, Modal } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/EditGridCellsStyle';
import api from '../conf';
import { Button } from 'native-base';

export default function EditGridCells(props) { 

    // Grid Information
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [grid, currentGrid] = useState(props.route.params.currentGrid)
    const [gridCells, setGridsCells] = useState([]);
    const [cols, setCols] = useState(props.route.params.currentGrid.columns);
    const [deleteCell, setDeleteCell] = useState([]);
    const [restoreCell, setRestoreCell] = useState([]);
    const [deleteButton, setDeleteButton] = useState(false);
    const [confirmButton, setConfirmButton] = useState(false);

    let charList = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    charList += "abcdefghijklmnopqrstuvwxyz";

    const createAlert = () =>
    Alert.alert(
      "Invalid Deletion",
      "Please empty a stockpile before attempting to temorarily delete it.",
      [
        { text: "Ok", onPress: () => console.log("ok") }
      ],
      { cancelable: false }
    );

    // Rerender when we navigate to the page
    useEffect(() => {
        async function getGrid () {
            grid.cells = (grid.rows * grid.columns);
            currentGrid(grid);
            let apiBaseUrl: string = '/api/grid_cells/findallcellsofgrid';
            api.get(apiBaseUrl, {
                params: {
                    grid: props.route.params.currentGrid.id
                }
            })
            .then(
                function(response) {
                    for (var i = 0; i <= grid.rows; i++) {
                        response.data.grid_cells.push({
                            id: i * 1000000,
                            row: i,
                            col: 0,
                            is_deleted: false,
                            fullness: 5
                        })
                    }
                    for (var j = 1; j <= grid.columns; j++) {
                        response.data.grid_cells.push({
                            id: j * 5000000,
                            row: 0,
                            col: j,
                            is_deleted: false,
                            fullness: 5
                        })
                    }
                    setGridsCells(response.data.grid_cells.sort(
                        function (a, b) { 
                            if (a.row !== b.row) {
                                return a.row > b.row;
                            } else {
                                return a.col > b.col
                            }
                    }).filter(
                        function(cells) {
                            if (cells.row <= props.route.params.currentGrid.rows) {
                                if (cells.col <= props.route.params.currentGrid.columns) {
                                    if (cells.is_deleted) {
                                        grid.cells = grid.cells - 1;
                                        currentGrid(grid)
                                    }
                                    return cells
                                }
                            }
                        }
                    ))}
            ).catch(function() {
                console.log("No existing grid cells");
            })
        }
        getGrid();
    }, []);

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
    }
    
    const renderItem = ({item}) => {
        let picker;
        if (item.is_deleted) {
            picker = styles.item0;
        } else {
            picker = (item.fullness == 0 ? (styles.item1) : 
            (item.fullness == 1 ? (styles.item2) : 
            (item.fullness == 2 ? (styles.item3) :
            (item.fullness == 5 ? (styles.item5) :
            ((styles.item4)))))
        )};
        if (item.fullness == 5 ) {
            if (item.row === 0 && item.col === 0) {
                return (
                    <Text style={picker}></Text>
                );  
            }
            if (item.col === 0) {
                return (
                    <Text style={picker}>{item.row}</Text>
                );
            }
        } else {
            return (
                <TouchableOpacity style={picker} onPress={() => onSelect(item)}>
                </TouchableOpacity>
            ); 
        }
    };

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

    const renderHeaderItem = ({item}) => {
        if (item.col === 0) {
            return (
                <Text style={styles.item5}></Text>
            );
        }
        if (item.col >= 9) {
            return (
                <Text style={styles.item5}>{charList[item.col]}</Text>
            );
        }
        if (item.row === 0) {
            return (
                <Text style={styles.item5}>{charList[item.col-1]}</Text>
            );
        }
    }
    const renderHeader = () => {
        let firstRow = (gridCells.filter(function(cells) {
            if (cells.row === 0) {
                return cells
            }
        }))
        return <FlatList data={firstRow} keyExtractor={item => item.col}
            renderItem={renderHeaderItem} numColumns={cols + 1}/>
    }

    return (
        <View style={{flex: 1}}>
            <Header name="Edit Grid Cells"/>
            <View style={styles.container}>
            <Text style={styles.label}>Click on the cells which you want to enable (those in grey) or disable (those not in grey).</Text>
                <FlatList data={gridCells.filter(function(cells) { if (cells.row !== 0) {return cells}})} style={styles.container2}
                    ListHeaderComponent={renderHeader}
                    renderItem={renderItem} numColumns={cols + 1}
                    stickyHeaderIndices={[0]}/>
            </View>
            <View style={styles.buttonCont}>
                <Button style={styles.buttonCont1} onPress={() => setModal(true)} >
                        <Text style={styles.button1}>Confirm Grid</Text>
                </Button>
                <Text></Text>
                <Button style={styles.buttonCont1} onPress={() => cancelGrid()} >
                        <Text style={styles.button1}>Cancel</Text>
                </Button>
            </View>
            <Modal visible={modal}>
                <View style={styles.container1}>
                    <Text style={styles.label1}>Are you sure that you want to update the {grid.location} Grid with {grid.cells} active cells?</Text>
                    <Button style={styles.buttonContModal} disabled={confirmButton} onPress={() => onSubmit()} >
                        <Text style={styles.buttonModal}>Update {grid.location}</Text>
                    </Button>
                    <Text></Text>
                    <Button style={styles.buttonContModal} disabled={confirmButton} onPress={() => closeSubmitModal()} >
                        <Text style={styles.buttonModal}>Oops, that was a mistake!</Text>
                    </Button>
                </View>
            </Modal>
            <Modal visible={deleteModal}>
                <View style={styles.container1}>
                    <Text style={styles.label1}>Are you sure that you want cancel the creation of {grid.location} Grid?</Text>
                    <Button style={styles.buttonContModal} disabled={deleteButton} onPress={() => onDelete()} >
                        <Text style={styles.buttonModal}>Delete {grid.location}</Text>
                    </Button>
                    <Text></Text>
                    <Button style={styles.buttonContModal} disabled={deleteButton} onPress={() => closeDeleteModal()} >
                        <Text style={styles.buttonModal}>Oops, that was a mistake!</Text>
                    </Button>
                </View>
            </Modal>
        </View>
    );
};