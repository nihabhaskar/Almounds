import React, {useState, useEffect } from 'react';
import { useFonts } from '@use-expo/font';
import Spinner from 'react-native-loading-spinner-overlay';
import { Form, Label, Button, Item, Input } from 'native-base';
import { View, Text, TouchableOpacity, FlatList, Alert, Modal, SafeAreaView, ScrollView, StyleSheet, Dimensions } from 'react-native';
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
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    },
    spinnerTextStyle: {
        color: '#FFF'
    },
    // Confirm button
    confirmContainer: {
        top: '2%',
        width: "45%",
        backgroundColor: "#24E03A",
        flexDirection: "row",
        alignSelf: 'center',
        borderRadius: .02 * height,
    },
    // Cancel button
    cancelContainer: {
        top: "2%",
        width: "45%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        borderRadius: .02 * height,
    },
        // Cancel button
        cancelContainer2: {
            marginTop: '4%',
            width: "90%",
            height: "15%",
            backgroundColor: "#E03024",
            alignSelf: 'center',
            justifyContent: "center",
            borderRadius: .02 * height,
        },
    // Confirm button
    addContainer: {
        marginTop: '4%',
        width: "90%",
        height: "15%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    // Field names
    field: {
        fontFamily: "Quicksand-Bold",
    },
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
        fontSize: 0.045 * width,
        textAlign: 'center',
        
    },
    enabled: {
        backgroundColor: '#24E03A',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 1,
        flex: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    disabled: {
        backgroundColor: '#B3B3B3',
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
        width: "100%",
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
    // Entry form
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between'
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
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingTop: 0.02 * height,
        paddingBottom: 0.02 * height,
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
    bottomRow: {
        flex: .1,
        flexDirection: 'row',
        justifyContent: "space-around",
    }
  });

export default function EditGridCells(props) { 
    const [isLoaded] = useFonts(customFonts);
    const [modal, setModal] = useState(false);
    const [name, setName] = useState(props.route.params.name)
    const [rows, setRows] = useState(props.route.params.rows);
    const [cols, setCols] = useState(props.route.params.cols);
    const [data, setData] = useState([]);
    const [header, setHeader] = useState([]);
    const [disabled, setDisabled] = useState(0);
    const [spinner, setSpinner] = useState(false);
    const [disabledCells, setDisabledCells] = useState([])
    let grid = null;
    let tempData = [];
    let tempHeader = [];

    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    changeLocaleLanguage(user.language)


    const createAlert = () =>
    Alert.alert(
        i18n.t('AddGridDetails.CancelCre') + name,
        i18n.t('AddGridDetails.Sure'),
      [
        { text: i18n.t('AddGridDetails.Yes'), onPress: () => props.navigation.navigate("Manage Grids") }, { text: "No", onPress: () => console.log("Did not want to cancel") }
      ],
      { cancelable: false }
    );

    useEffect(() => {
        console.log("useeffect")
        tempHeader.push({key:'0', label: ''})
        for (let i = 1; i < cols + 1; i++) {
            if (i > 8) {
                tempHeader.push({key:String(i), label: String.fromCharCode("A".charCodeAt(0) + i)})
            } else {
                tempHeader.push({key:String(i), label: String.fromCharCode("A".charCodeAt(0) + i - 1)})
            }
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
            setDisabledCells(disabledCells);
            setDisabled(disabled+1);
        } else {
            let disabledcell = disabledCells.findIndex(function(truecell) {
                return truecell.key == item.key
            })
            disabledCells.splice(disabledcell, 1);
            setDisabledCells(disabledCells);
            setDisabled(disabled-1);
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

    async function onClick() {
        setSpinner(true);
        await createGrid();
        showMessage({
            message: i18n.t('AddGridDetails.Success'),
            description: i18n.t('AddGridDetails.New') + name + i18n.t('AddGridDetails.Created'),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle,
        });
        props.navigation.navigate("Manage Grids");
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
                        let apiDeleteUrl: string = '/api/grid_cells/invalidategridcell';
                        let deletePayload: object = {
                            "id": fakecell.id,
                        }
                        await api.put(apiDeleteUrl, deletePayload)
                        .then(function(response) {
                            console.log("Marked this cell as invalid")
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
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('AddGridDetails.AddGrid')} type="md-arrow-round-back"/>
                <SafeAreaView style={{flex: 1}}>
                    <ScrollView style={{flex: .9}} stickyHeaderIndices={[1]}>
                        <View style={styles.container1}>
                            <Label style={styles.titleLabel}>{i18n.t('AddGridDetails.AddGrid')}</Label>
                            <Text style={styles.label}>{i18n.t('EditGridCells.Subtitle')}</Text>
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
                    <View style={styles.bottomRow}>
                        <Button style={styles.confirmContainer} onPress={() => setModal(true)} >
                            <Text style={styles.buttonText}>{i18n.t('EditGridCells.ConfirmG')}</Text>
                        </Button>
                        <Button style={styles.cancelContainer} onPress={() => cancelGrid()} >
                            <Text style={styles.buttonText}>{i18n.t('EditGridCells.Cancel')}</Text>
                        </Button>
                    </View>
                    <Modal visible={modal}>
                        <Form style={styles.form}>
                            <Label style={styles.title}>{i18n.t('AddGridDetails.ConfirmGrid')}</Label>
                            <View>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.GridName')}</Label>
                                    <Input placeholder={name} disabled={true} />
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
                                    <Input placeholder={(rows * cols - disabled).toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('EditGridCells.Disabled')}</Label>
                                    <Input placeholder={disabled.toString()} disabled={true} />
                                </Item>
                                <Button style={styles.addContainer} onPress={() => onClick()} >
                                    <Text style={styles.buttonText}>{i18n.t('AddGridDetails.Add')}{name}</Text>
                                </Button>
                                <Button style={styles.cancelContainer2} onPress={() => setModal(false)} >
                                    <Text style={styles.buttonText}>{i18n.t('EditGridCells.Cancel')}</Text>
                                </Button>
                                <Spinner
                                    visible={spinner}
                                    textContent={i18n.t('AddGridDetails.Creating')}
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