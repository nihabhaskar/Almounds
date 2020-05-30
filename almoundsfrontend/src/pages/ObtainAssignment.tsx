import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List, Button, Text } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import i18n from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';

export default function ViewAllAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');
    const [numberLoads, setNumberLoads] = useState(0);

    const { getCurrUser } = React.useContext(AuthContext);
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";


    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/loads/getunassignedloads';
            api.get(apiBaseUrl)
            .then(
            async function(response) {
                let activeGrids = []
                await api.get('/api/grids/getallactivegrids')
                .then(function(response2) {
                    activeGrids = response2.data.grids;
                })
                for (var i = 0; i < response.data.loads.length; i++) {
                    console.log(response.data.loads[i])
                    let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
                    await api.get(apiCellUrl, {params: {id: response.data.loads[i].cell}})
                    .then(function(response1) {
                        response.data.loads[i].cellLocation = (charList[response1.data.grid_cell.col] + response1.data.grid_cell.row);
                        response.data.loads[i].gridLocation = activeGrids[response1.data.grid_cell.grid - 1].location;
                    }).catch(function(error) {
                        console.log("sad")
                    })
                }
                setAllLoads(response.data.loads)
                setPartialLoads(response.data.loads);
            })
        }, [])
    );

    const goToNextScreen = (item) => {
        props.navigation.navigate('Edit User', {userToEdit: item})
    }

    const updateFilter = (text) => {
        setSearch(text);
        setPartialLoads(allLoads.filter(function(user){
            const itemData = user.first_name.toUpperCase();
            const lastData = user.last_name.toUpperCase();
            const combinedData = itemData + ' ' + lastData;
            const textData = text.trim().toUpperCase();
            const combinedTextData = text.toUpperCase().trim();
            return itemData.startsWith(textData) || lastData.startsWith(textData) || combinedData.startsWith(combinedTextData);
        }))
    }
    const FlatListItemSeparator = () => {
        return (
              <View
                style={styles.seperator}
              />
            );
    }

    return (
        <View style={styles.topview}>
            <Header {...props} name="Obtain Assignment" type="md-menu"/>
            <SearchBar value={search} onChangeText={(text) => updateFilter(text)} />
            <View style={styles.topview}>
                <List>
                    <FlatList
                        keyExtractor={item => item.loadinfo_id}
                        data={partialLoads}
                        renderItem={({ item }) => ( 
                            <ListItem 
                                title={`Huller Ticket: ${item.huller_ticket}`}
                                subtitle={`License Plate: ${item.license_plate}\nAssigned Grid: ${item.gridLocation}\nAssigned Grid Cell: ${item.cellLocation}`}
                                onPress={() => setNumberLoads(numberLoads + 1)}
                            />)}
                        ItemSeparatorComponent = { FlatListItemSeparator }
                    />
                </List>
            </View>
            <Button style={styles.buttonCont} onPress={() => onEdit()}>
                    <Text style={styles.button}>Assign {numberLoads} loads</Text>
            </Button>
        </View>
    );
}

let height = Dimensions.get('window').height;
let width = Dimensions.get('window').width;

const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Optima",
    },
    listview: {
        flex:1,
        fontFamily: "Optima",
        marginBottom: "5%"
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
      padding: 10,
      fontSize: 18,
      height: 44,
    },
    buttonCont: {
        width: "100%",
        backgroundColor: "#A8A8A8",
        justifyContent: "center",
        marginBottom: ".33%"
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Optima",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        paddingTop: "2%",
        paddingBottom: "6%"
    },
});

