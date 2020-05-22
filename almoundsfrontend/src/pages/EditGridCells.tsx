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
    const [cols, setCols] = useState(grid.columns);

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
        let apiBaseUrl: string = '/api/grid_cells/findallcellsofgrid';
        api.get(apiBaseUrl, {
            params: {
                grid: props.route.params.currentGrid.id
            }
        })
        .then(
            function(response) {
                setGridsCells(response.data.grid_cells)
            }
        ).catch(function() {
            console.log("No existing grids");
        })
    }, []);

    const onSelect = (item) => {
        setGridsCells(gridCells.filter(function(cells) {
            if (cells.id === item.id) {
                if (cells.is_deleted) {
                    cells.is_deleted = false;
                    grid.cells = grid.cells + 1;
                    currentGrid(grid)
                } else {
                    if (cells.fullness !== 0) {
                        createAlert();
                    } else {
                        cells.is_deleted = true;
                        grid.cells = grid.cells - 1;
                        currentGrid(grid)
                    }
                }
                return cells;
            } else {
                return cells;
            }
        })); 
    };
    const cancelGrid = () => {
        if (props.route.params.screenFrom === "addgrid") {
            setDeleteModal(true);
        } else {
            props.navigation.navigate("Edit Grid", {gridToEdit: props.route.params.currentGrid})
        }
    }

    const onDelete = () => {
        // delete all grid cells and grid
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
            ((styles.item4))))
        )};
        return (
            <TouchableOpacity style={picker} onPress={() => onSelect(item)}>
                <Text>{item.row + 1}</Text>
                <Text>{item.col + 1}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{flex: 1}}>
            <Header name="Edit Grid Cells"/>
            <View style={styles.container}>
                <Text style={styles.label}>Click on the cells which are unwanted</Text>
                <FlatList data={gridCells} style={styles.container2} renderItem={renderItem} numColumns={cols}/>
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
                <View style={styles.container}>
                    <Text style={styles.label1}>Are you sure that you want to update the {grid.location} Grid with {grid.cells} cells?</Text>
                    <Button style={styles.buttonCont1} onPress={() => onSubmit()} >
                        <Text style={styles.button1}>Add {location}</Text>
                    </Button>
                    <Text></Text>
                    <Button style={styles.buttonCont1} onPress={() => setModal(false)} >
                        <Text style={styles.button1}>Oops, that was a mistake!</Text>
                    </Button>
                </View>
            </Modal>
            <Modal visible={deleteModal}>
                <View style={styles.container}>
                    <Text style={styles.label1}>Are you sure that you want cancel the creation of {grid.location} Grid?</Text>
                    <Button style={styles.buttonCont1} onPress={() => onDelete()} >
                        <Text style={styles.button1}>Delete {location}</Text>
                    </Button>
                    <Text></Text>
                    <Button style={styles.buttonCont1} onPress={() => setDeleteModal(false)} >
                        <Text style={styles.button1}>Oops, that was a mistake!</Text>
                    </Button>
                </View>
            </Modal>
        </View>
    );
};