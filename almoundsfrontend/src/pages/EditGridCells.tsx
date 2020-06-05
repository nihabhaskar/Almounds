import React, {useState, useEffect, useRef} from 'react';
import { useFonts } from '@use-expo/font';
import Spinner from 'react-native-loading-spinner-overlay';
import { Form, Button, Label, Item, Input } from 'native-base';
import { View, Text, TouchableOpacity, FlatList, Alert, Modal, StyleSheet, Dimensions, SafeAreaView, ScrollView } from 'react-native';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf';
import { showMessage, hideMessage } from "react-native-flash-message";
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { AuthContext } from '../navigation/context';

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
        top: '2%',
        width: "45%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginRight: 10,
    },
    // Confirm button
    disabled: {
        top: '2%',
        width: "45%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginRight: 10,
    },
    // Stockpile title
    title: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        bottom: "5%",
        textAlign: 'center',
        paddingTop: "50%",
    },
    // Field names
    field: {
        fontFamily: "Quicksand-Bold",
    },
    // Entry form
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between'
    },
    // Cancel button
    cancelContainer: {
        top: "2%",
        width: "45%",
        backgroundColor: "#E03024",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    label: {
        alignSelf: 'center',
        textAlign: 'center',
        width: "104%",
        fontFamily: "Quicksand-Bold",
        fontSize: 0.045 * width,
        
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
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
    container: {
        flex: .9,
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
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 0.06 * width,
        fontFamily: "Quicksand-Medium",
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
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
    bottomRow: {
        flex: .1,
        flexDirection: 'row',
        justifyContent: "space-evenly",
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
    // Header spacing
    container3: {
        marginHorizontal: 0.03 * width,
    },
    // Wrapper for prompt
    container4: {
        marginHorizontal: 0.03 * width,
    },
    // Space above header
    container5: {
        marginHorizontal: 0.03 * width,
        borderColor: "#F2F2F2",
        borderTopWidth: 0.03 * height,
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingTop: 0.02 * height,
        paddingBottom: 0.02 * height,
    },
    // Dropdown menu
    container6: {
        flex: 1,
        width: "90%",
        alignSelf: 'center',
        textAlign: 'center',
    },
    // Cancel button
    cancelContainer2: {
        top: "2%",
        width: "80%",
        backgroundColor: "#E03024",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    // Confirm button
    updateContainer: {
        top: '5%',
        width: "80%",
        backgroundColor: "#24E03A",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .03 * height,
        marginTop: .03 * height,
    },
    spinnerTextStyle: {
        color: '#FFF'
    },
  });

export default function EditGridCells(props) { 
    const [isLoaded] = useFonts(customFonts);
    // Grid Information
    const [modal, setModal] = useState(false);
    const [grid, currentGrid] = useState(props.route.params.currentGrid)
    const [data, setData] = useState([]);
    const [rows, setRows] = useState(props.route.params.currentGrid.rows);
    const [cols, setCols] = useState(props.route.params.currentGrid.columns);
    const [deleteCell, setDeleteCell] = useState([]);
    const [restoreCell, setRestoreCell] = useState([]);
    const [header, setHeader] = useState([]);
    const [disabled, setDisabled] = useState(0);
    const [enabled, setEnabled] = useState(0);
    const [spinner, setSpinner] = useState(false);
    
    let tempHeader = [];
    let tempArray = [];

    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    changeLocaleLanguage(user.language)

    const createAlert = () =>
    Alert.alert(
        i18n.t('EditGridCells.Invalid'),
        i18n.t('EditGridCells.Empty'),
      [
        { text: "OK", onPress: () => console.log("ok") }
      ],
      { cancelable: false }
    );

    // Rerender when we navigate to the page
    useEffect(() => {
        loadGrid();
    }, []);

    // Load a specific grid
    async function loadGrid () {
        let apiBaseUrl: string = '/api/grid_cells/findallcellsofgrid';
        let payload: object = {
            params: {
                grid: grid.id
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
                tempArray = (tempCells.map((cell) => ({key: cell.id.toString(), full: cell.fullness, blocked: cell.is_invalid, label: cell.row, elevatorId: 0})));
                console.log("Found cells");
                setHeader(tempHeader);
                setData(tempArray);
            })
            .catch (function(error) {
                console.log("No cells in this grid");
            }
        );
    }

    const onSelect = (item) => {
        // Lists of changed cells
        let cellsToRestore = restoreCell;
        let cellsToDelete = deleteCell;
        let tempData = data.slice();

        // Togglable cells
        if (item.blocked || item.full === 0) {
            let cell = tempData.findIndex(function(truecell) {
                return truecell.key == item.key
            })
            if (tempData[cell].blocked) {
                let index = cellsToDelete.indexOf(tempData[cell])
                if (index > -1) {
                    cellsToDelete.splice(index, 1)
                } else {
                    cellsToRestore.push(tempData[cell])
                }
            } else {
                let index = cellsToRestore.indexOf(tempData[cell])
                if (index > -1) {
                    cellsToRestore.splice(index, 1)
                } else {
                    cellsToDelete.push(tempData[cell])
                }
            }
            tempData[cell].blocked = !tempData[cell].blocked;
            setData(tempData);
            setDeleteCell(cellsToDelete);
            setRestoreCell(cellsToRestore);
            console.log("Delete", cellsToDelete);
            console.log("Restore", cellsToRestore)
        // Cells with loads in them
        } else {
            createAlert();
        }
    };

    const cancelGrid = () => {
        props.navigation.navigate("Edit Grid", {gridToEdit: props.route.params.currentGrid})
    }

    const renderHeaderItem = ({item}) => {
        return (
            <View style={styles.header}>
                <Text style={styles.headerlabel}>
                    {item.label}
                </Text>
            </View>
        );
    }
    
    const renderItem = ({item}) => {
        // Setting the color and style of the cell
        let cellStyle: object = 
            (item.full === 5 ? (styles.header) : 
            (item.blocked ? (styles.invalid) :
            (item.full === 0 ? (styles.full0) :
            (styles.full4))));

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
            return (
                <TouchableOpacity style={cellStyle} onPress={() => onSelect(item)}>
                </TouchableOpacity>
            );
        }
    };

    const onSubmit = async () => {
        setSpinner(true);
        var i = 0;
        let apiDeleteUrl: string = '/api/grid_cells/invalidategridcell';
        let apiRestoreUrl: string = 'api/grid_cells/restoregridcell'
        for (i = 0; i < deleteCell.length; i++) {
            if (deleteCell[i].blocked) {
                let cellPayload: object = {
                    "id": deleteCell[i].key
                }
                await api.put(apiDeleteUrl, cellPayload)
                .then( function(response) {
                    console.log("Grid Cell is invalidated");
                })
                .catch(function(error) {
                    console.log("Grid Cell failed to invalidate");
                })
            }
        }
        for (i = 0; i < restoreCell.length; i++) {
            if (!restoreCell[i].blocked) {
                let cellPayload: object = {
                    "id": restoreCell[i].key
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
        showMessage({
            message: i18n.t('EditGridCells.UpdateS'),
            description: i18n.t('EditGridCells.Grid') + grid.location + i18n.t('EditGridCells.Updated'),
            type: "success"
        });
        props.navigation.navigate("Manage Grids")
    }

    async function confirm() {
        let disabledinner = 0;
        let enabledinner = 0;
        for (let i = 0; i < data.length; i++) {
            if (data[i].blocked && data[i].full != 5) {
                disabledinner += 1;
            } else {
                enabledinner += 1;
            }
        }
        enabledinner = (rows * cols) - disabledinner;
        setDisabled(disabledinner);
        setEnabled(enabledinner);
        setModal(true);
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditGridCells.Header')} type="md-arrow-round-back"/>
                <SafeAreaView style={{flex: 1}}>
                    <ScrollView style={{flex: .9}} stickyHeaderIndices={[1]}>
                        <View style={styles.container6}>
                            <Label style={styles.titleLabel}>{i18n.t('EditGridCells.Header')}</Label>
                            <Text style={styles.label}>{i18n.t('EditGridCells.Subtitle')}</Text>
                        </View>
                        <View style={styles.container3}>
                            <FlatList data={header} keyExtractor={item => item.key} 
                                style={styles.container5} renderItem={renderHeaderItem} key={cols} numColumns={cols + 1}/>
                        </View>
                        <View style={styles.container4}>
                            <FlatList data={data} keyExtractor={item => item.key} 
                                style={styles.container4} renderItem={renderItem} key={cols} numColumns={cols + 1}/>
                        </View>
                    </ScrollView>
                    <View style={styles.bottomRow}>
                        <Button disabled={deleteCell.length == 0 && restoreCell.length == 0} style={(deleteCell.length == 0 && restoreCell.length == 0) ? styles.disabled : styles.confirmContainer} onPress={() => confirm()} >
                                <Text style={styles.buttonText}>{i18n.t('EditGridCells.Confirm')}</Text>
                        </Button>
                        <Button style={styles.cancelContainer} onPress={() => cancelGrid()} >
                                <Text style={styles.buttonText}>{i18n.t('EditGridCells.Cancel')}</Text>
                        </Button>
                    </View>
                    <Modal visible={modal}>
                        <Form style={styles.form}>
                            <Label style={styles.title}>{i18n.t('EditGridCells.ConfirmGrid')}</Label>
                            <View>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.GridName')}</Label>
                                    <Input placeholder={grid.location} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.Rows')}</Label>
                                    <Input placeholder={rows.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.Cols')}</Label>
                                    <Input placeholder={cols.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.Active')}</Label>
                                    <Input placeholder={enabled.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.Disabled')}</Label>
                                    <Input placeholder={disabled.toString()} disabled={true} />
                                </Item>
                                <Button style={styles.updateContainer} onPress={() => onSubmit()} >
                                    <Text style={styles.buttonText}>{i18n.t('EditGridCells.Update')}</Text>
                                </Button>
                                <Button style={styles.cancelContainer2} onPress={() => setModal(false)} >
                                    <Text style={styles.buttonText}>{i18n.t('EditGridCells.Cancel')}</Text>
                                </Button>
                                <Spinner
                                    visible={spinner}
                                    textContent={i18n.t('EditGridCells.Updating')}
                                    textStyle={styles.spinnerTextStyle}
                                />
                            </View>
                        </Form>
                    </Modal>
                </SafeAreaView>
            </View>
        );
    };
};