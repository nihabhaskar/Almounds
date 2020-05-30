import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions, RefreshControl, ScrollView, Alert } from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List, Button, Text } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';

export default function ViewAllAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');
    const [isRefreshing, setIsRefreshing] = useState(true);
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
        props.navigation.navigate('Edit User', {userToEdit: item})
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

    return (
        <View style={styles.topview}>
            <Header {...props} name="View All Assignments" type="md-menu"/>
            <SearchBar value={search} onChangeText={(text) => updateFilter(text)} />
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
        </View>
    );
}

let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Optima",
    },
    listview: {
        flex:1,
        fontFamily: "Optima",
    },
    text: {
        fontFamily: 'Optima',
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
});