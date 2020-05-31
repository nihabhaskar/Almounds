import React, { useState, useReducer } from 'react';
import { View, FlatList, StyleSheet, Dimensions, RefreshControl, ScrollView, Alert, Modal } from 'react-native';
import { SearchBar, ListItem, } from "react-native-elements";
import { List, Button, Text, Form, Label, Item, Input } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';
import { AppLoading } from 'expo';
import { useFonts } from '@use-expo/font';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

export default function ViewAllAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');
    const [isRefreshing, setIsRefreshing] = useState(true);
    const [isLoaded] = useFonts(customFonts);
    const [currentItem, setCurrentItem] = useState(null);
    const [modal, setModal] = useState(false);
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";

    useFocusEffect(
        React.useCallback(() => {
            setIsRefreshing(true);
            let apiBaseUrl: string = '/api/loads/getassignedloads';
            api.get(apiBaseUrl)
            .then(
            async function(response) {
                let activeGrids = [];
                let activeUsers = [];
                await api.get('/api/grids/getallactivegrids')
                .then(function(response2) {
                    activeGrids = response2.data.grids;
                })
                await api.get('/api/users/getallusers')
                .then (function(response3) {
                    activeUsers = response3.data.users;
                })
                for (var i = 0; i < response.data.loads.length; i++) {
                    let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
                    await api.get(apiCellUrl, {params: {id: response.data.loads[i].cell}})
                    .then(function(response1) {
                        response.data.loads[i].cellLocation = (charList[response1.data.grid_cell.col] + response1.data.grid_cell.row);
                        response.data.loads[i].gridLocation = activeGrids[response1.data.grid_cell.grid - 1].location;
                        response.data.loads[i].assignedUser = (activeUsers[response.data.loads[i].assigned_to].first_name + " " + activeUsers[response.data.loads[i].assigned_to].last_name);
                    }).catch(function(error) {
                        console.log("sad")
                    })
                }
                setAllLoads(response.data.loads.filter(item => item.assigned_to))
                setPartialLoads(response.data.loads.filter(item => item.assigned_to));
                setIsRefreshing(false);
            })
        }, [])
    );

    const goToNextScreen = (item) => {
        setModal(true); 
        setCurrentItem(item);
    }

    const updateFilter = (text) => {
        setSearch(text);
        setPartialLoads(allLoads.filter(function(item){
            const itemData = item.huller_ticket.toString();
            const textData = text.trim().toUpperCase();
            return itemData.startsWith(textData)
        }))
    }

    const FlatListItemSeparator = () => {
        return (
              <View
                style={styles.seperator}
              />
            );
    }

    const onRefresh = async () => {
        setIsRefreshing(true);
        let apiBaseUrl: string = '/api/loads/getassignedloads';
        await api.get(apiBaseUrl)
        .then(
        async function(response) {
            let activeGrids = [];
            let activeUsers = [];
            await api.get('/api/grids/getallactivegrids')
            .then(function(response2) {
                activeGrids = response2.data.grids;
            })
            await api.get('/api/users/getallusers')
            .then (function(response3) {
                activeUsers = response3.data.users;
            })
            for (var i = 0; i < response.data.loads.length; i++) {
                let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
                await api.get(apiCellUrl, {params: {id: response.data.loads[i].cell}})
                .then(function(response1) {
                    response.data.loads[i].cellLocation = (charList[response1.data.grid_cell.col] + response1.data.grid_cell.row);
                    response.data.loads[i].gridLocation = activeGrids[response1.data.grid_cell.grid - 1].location;
                    response.data.loads[i].assignedUser = (activeUsers[response.data.loads[i].assigned_to].first_name + " " + activeUsers[response.data.loads[i].assigned_to].last_name);
                }).catch(function(error) {
                    console.log("sad")
                })
            }
            setAllLoads(response.data.loads.filter(item => item.assigned_to))
            setPartialLoads(response.data.loads.filter(item => item.assigned_to));
        })
        setIsRefreshing(false);
        setSearch('');
    }

    const EmptyText = () => {
        if (search == '') {
            return (
            <View style={styles.emptyView}>
                <Text>There are no loads which are currently assigned to people.</Text>
            </View>
            ) 
        }
        return (
            <Text></Text>
        )
    }

    const closeModal = () => {
        setModal(false);
        setCurrentItem(null);
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={styles.topview}>
                <Header {...props} name="View My Assignments" type="md-menu"/>
                <SearchBar placeholder={"HullerTicket"} value={search} onChangeText={(text) => updateFilter(text)} />
                <View style={styles.listview}>
                    <ScrollView refreshControl={
                        <RefreshControl 
                            refreshing={isRefreshing}
                            onRefresh={() => onRefresh()}
                        />
                    }>
                        <List>
                            <FlatList
                                keyExtractor={item => item.loadinfo_id}
                                data={partialLoads}
                                renderItem={({ item }) => ( 
                                    <ListItem 
                                        chevron={{color: 'black'}}
                                        title={`Huller Ticket: ${item.huller_ticket}`}
                                        subtitle={`Assigned To: ${item.assignedUser}\nLicense Plate: ${item.license_plate}\nAssigned Grid: ${item.gridLocation}\nAssigned Grid Cell: ${item.cellLocation}`}
                                        onPress={() => goToNextScreen(item)}
                                    />)}
                                ItemSeparatorComponent = { FlatListItemSeparator }
                                ListEmptyComponent = { isRefreshing ? <Text></Text> : EmptyText }
                            />
                        </List>
                    </ScrollView>
                </View>
                <Modal visible={modal}>
                    <View style={styles.container1}>
                        <Form style={styles.form}>
                            <View style={styles.buttonRow}>
                                <Label style={styles.titleLabel}>Assigned Load Management</Label>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Huller Ticket:</Label>
                                    <Input placeholder={currentItem ? currentItem.huller_ticket : "None"} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Grid Location:</Label>
                                    <Input placeholder={currentItem ? currentItem.gridLocation : "None"} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Grid Cell:</Label>
                                    <Input placeholder={currentItem ? currentItem.cellLocation : "None"} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Assigned To:</Label>
                                    <Input placeholder={currentItem ? currentItem.assignedUser : "None"} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Grower:</Label>
                                    <Input placeholder={currentItem ? currentItem.grower : "None"} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Almond Type:</Label>
                                    <Input placeholder={currentItem ? currentItem.almond_type : "None"} disabled={true} />
                                </Item>
                                <Button style={styles.buttonCont1} onPress={() => onConfirm()} >
                                    <Text style={styles.button}>Confirm Dropoff</Text>
                                </Button>
                                <Button style={styles.buttonCont2} onPress={() => onUnassign()} >
                                    <Text style={styles.button}>Unassign Load</Text>
                                </Button>
                                <Button style={styles.buttonCont3} onPress={() => closeModal()} >
                                    <Text style={styles.button}>Cancel</Text>
                                </Button>
                            </View>
                        </Form>
                    </View>
                </Modal>
            </View>
    )};
}

let height = Dimensions.get('window').height;
let width = Dimensions.get('window').width;


const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Quicksand-Medium",
    },
    listview: {
        flex:1,
        fontFamily: "Quicksand-Medium",
    },
    text: {
        fontFamily: 'Quicksand-Medium',
    },
    seperator: {
        height: .0011 * height,
        width: "100%",
        backgroundColor: "#000",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    item: {
        padding: .011 * height,
        height: .049 * height,
        fontSize: .016 * height
    },
    emptyView: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center', 
        paddingBottom: "30%",
        paddingTop: "50%"
    },
    buttonCont1: {
        top: "10%",
        width: "90%",
        height: "10%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .02 * height,
    },
    // Edit button
    buttonCont2: {
        top: "6%",
        bottom: "5%",
        width: "90%",
        height: "10%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .02 * height,
    },
    buttonCont3: {
        top: "3%",
        width: "90%",
        height: "10%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .005 * height,
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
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
    container1: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.08 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        bottom: "4%"
    },
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
    },
    field: {
        fontFamily: "Quicksand-Bold",
    },
});
