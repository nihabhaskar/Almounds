import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions, RefreshControl, ScrollView, Alert } from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List, Button, Text } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';
import { useFonts } from '@use-expo/font';
import Spinner from 'react-native-loading-spinner-overlay';
import { AppLoading } from 'expo';
import { showMessage, hideMessage } from "react-native-flash-message";
import i18n, {changeLocaleLanguage} from '../locales/translations';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

export default function ViewAllAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');
    const [numberLoads, setNumberLoads] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [assigning, isAssigning] = useState(true);
    const [assigned, setAssigned] = useState(false)
    const [spinner, setSpinner] = useState(false);
    const { getCurrUser } = React.useContext(AuthContext);
    const [isLoaded] = useFonts(customFonts);
    let user = getCurrUser();
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";

    // spanish <--> english
    changeLocaleLanguage(user.language)

    useFocusEffect(
        React.useCallback(() => {
            setNumberLoads(0);
            setIsRefreshing(true);
            let apiAssignedURL: string = '/api/loads/findloadsbyuser';
            let apiBaseUrl: string = '/api/loads/getunassignedloads';
            api.get(apiBaseUrl)
            .then(
            async function(response) {
                await api.get(apiAssignedURL, {params: {user_id: user.id}})
                .then(function(response) {
                    if (response.data.loads.length != 0) {
                        setAssigned(true);
                    }
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
                let activeGrids = []
                await api.get('/api/grids/getallactivegrids')
                .then(function(response2) {
                    activeGrids = response2.data.grids;
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
                for (var i = 0; i < response.data.loads.length; i++) {
                    let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
                    await api.get(apiCellUrl, {params: {id: response.data.loads[i].cell}})
                    .then(function(response1) {
                        response.data.loads[i].cellLocation = (charList[response1.data.grid_cell.col - 1] + response1.data.grid_cell.row);
                        response.data.loads[i].gridLocation = activeGrids[response1.data.grid_cell.grid - 1].location;
                    }).catch(function(error) {
                        console.log("sad")
                    })
                }
                setAllLoads(response.data.loads)
                setPartialLoads(response.data.loads);
                setIsRefreshing(false);
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        }, [])
    );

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

    const onSubmit = async () => {
        setIsRefreshing(true);
        let needsUpdate = allLoads.filter(item => item.assigned_to == user.id);
        await setAllLoads(allLoads.filter(item => item.assigned_to != user.id));
        for (var i = 0; i < needsUpdate.length; i++) {
            let apiBaseUrl: string = '/api/loads/assignto';
            let payload : object = {
                "user_id": needsUpdate[i].assigned_to,
                "load_id": needsUpdate[i].loadinfo_id
            };
            await api.put(apiBaseUrl, payload)
            .then(function(response) {
                console.log("Assigned Load")
            })
            .catch(function(error) {
                console.log("Failed to Assign")
            })
        }
        let currentLoads = numberLoads
        setNumberLoads(0);
        isAssigning(true);
        onRefresh();
        showMessage({
            message: i18n.t('ObtainAssignment.AssignSuccess'),
            description: i18n.t('ObtainAssignment.Message1') + currentLoads + i18n.t('ObtainAssignment.Message2'),
            type: "success"
        });
    }

    const onAdd = (newItem) => {
        console.log(assigned)
        allLoads.filter(function(item) {
            if (newItem.loadinfo_id === item.loadinfo_id) {
                if (item.assigned_to) {
                    item.assigned_to = null
                    if(numberLoads - 1 === 0) {
                        isAssigning(true);
                    }
                    setNumberLoads(numberLoads - 1);
                } else {
                    isAssigning(false);
                    item.assigned_to = user.id;
                    setNumberLoads(numberLoads + 1);
                }
            } 
            return item
        })
    }

    const onRefresh = async () => {
        setIsRefreshing(true)
        let apiBaseUrl: string = '/api/loads/getunassignedloads';
        await api.get(apiBaseUrl)
        .then(
            async function(response) {
                let activeGrids = []
                await api.get('/api/grids/getallactivegrids')
                .then(function(response2) {
                    activeGrids = response2.data.grids;
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
                for (var i = 0; i < response.data.loads.length; i++) {
                    let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
                    await api.get(apiCellUrl, {params: {id: response.data.loads[i].cell}})
                    .then(function(response1) {
                        response.data.loads[i].cellLocation = (charList[response1.data.grid_cell.col - 1] + response1.data.grid_cell.row);
                        response.data.loads[i].gridLocation = activeGrids[response1.data.grid_cell.grid - 1].location;
                    }).catch(function(error) {
                        console.log("sad")
                    })
                }
                setAllLoads(response.data.loads)
                setPartialLoads(response.data.loads);
        })
        .catch(function() {
            console.log("This shouldn't happen");
        })
        setNumberLoads(0);
        isAssigning(true);
        setIsRefreshing(false);
        setSpinner(false)
        setSearch('');
    }

    const obtainLoads = () => {
        Alert.alert(
            i18n.t('ObtainAssignment.AssignConfirm'),
            i18n.t('ObtainAssignment.AMessage1')+ numberLoads + i18n.t('ObtainAssignment.AMessage2'),
            [
              { text: i18n.t('ObtainAssignment.Yes'), onPress: function () { setSpinner(true);
                                                      onSubmit();}},
              { text: "No", onPress: () => console.log("no")}
            ],
            { cancelable: false }
          );    
    }

    const askConfirmation = (newItem) => {
        Alert.alert(
            i18n.t('ObtainAssignment.CurrAss'),
            i18n.t('ObtainAssignment.WantMore'),
            [
              { text: i18n.t('ObtainAssignment.Yes'), onPress: function () { setAssigned(false);
                                                      onAdd(newItem);}},
              { text: "No", onPress: () => setAssigned(true)}
            ],
            { cancelable: false }
          );    
    }

    const EmptyText = () => {
        if (search == '') {
            return (
                <View style={styles.emptyView}>
                    <Text style={styles.empty}>{i18n.t('ObtainAssignment.EmptyText')}</Text>
                </View>
            )
        }
        return (
            <Text></Text>
        )
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={styles.topview}>
                <Header {...props} name={i18n.t('ObtainAssignment.Obtain')} type="md-menu"/>
                <SearchBar placeholder={i18n.t('ObtainAssignment.Search')} inputStyle={styles.text} value={search} onChangeText={(text) => updateFilter(text)} />
                <Spinner
                    visible={spinner}
                    textContent={i18n.t('ObtainAssignment.Assigning')}
                    textStyle={styles.spinnerTextStyle}
                />
                <View style={styles.topview}>
                    <ScrollView refreshControl={
                        <RefreshControl 
                            refreshing={isRefreshing}
                            onRefresh={() => onRefresh()}
                        />
                    }>
                        <List>
                            <FlatList
                                keyExtractor={item => item.loadinfo_id}
                                data={partialLoads.sort((a,b) => b.date_entered.toString().localeCompare(a.date_entered.toString()))}
                                renderItem={({ item }) => ( 
                                    item.assigned_to ? (
                                    <ListItem 
                                        containerStyle={{backgroundColor: "#32CD32"}}
                                        titleStyle={styles.bold}
                                        title={`${i18n.t('ObtainAssignment.Huller')} ${item.huller_ticket}`}
                                        subtitleStyle={styles.text}
                                        subtitle={`${i18n.t('ObtainAssignment.License')} ${item.license_plate}\n${i18n.t('ObtainAssignment.AssignedG')} ${item.gridLocation}\n${i18n.t('ObtainAssignment.AssignedGC')} ${item.cellLocation}`}
                                        onPress={assigned ? () => askConfirmation(item) : () => onAdd(item)}
                                        rightIcon={{name: "check"}}
                                    />) :
                                    <ListItem 
                                        title={`${i18n.t('ObtainAssignment.Huller')} ${item.huller_ticket}`}
                                        titleStyle={styles.bold}
                                        subtitle={`${i18n.t('ObtainAssignment.License')} ${item.license_plate}\n${i18n.t('ObtainAssignment.AssignedG')} ${item.gridLocation}\n${i18n.t('ObtainAssignment.AssignedGC')} ${item.cellLocation}`}
                                        onPress={assigned ? () => askConfirmation(item) : () => onAdd(item)}
                                    />)}
                                ItemSeparatorComponent = { FlatListItemSeparator }
                                ListEmptyComponent = { isRefreshing ? <Text></Text> : EmptyText }
                            />
                        </List>
                    </ScrollView>
                </View>
                <Button style={numberLoads == 0 ? styles.buttonCont2 : styles.buttonCont1} disabled={assigning} onPress={() => obtainLoads()}>
                        <Text style={styles.button}>{i18n.t('ObtainAssignment.Assign')}{numberLoads}{i18n.t('ObtainAssignment.Loads')}</Text>
                </Button>
            </View>
        );
    }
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
        marginBottom: "5%"
    },
    emptyView: {
        flex: 1, 
        alignItems: 'center',
        justifyContent: 'center', 
        paddingBottom: "30%",
        paddingTop: "50%"
    },
    empty: {
        fontFamily: 'Quicksand-Medium',
        textAlign: "center"
    },
    bold: {
        fontFamily: 'Quicksand-Bold',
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
    buttonCont1: {
        width: "100%",
        backgroundColor: "#24E056",
        justifyContent: "center",
        marginBottom: ".33%",
    },
    buttonCont2: {
        width: "100%",
        backgroundColor: "#B3B3B3",
        justifyContent: "center",
        marginBottom: ".33%",
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        paddingTop: "2%",
        paddingBottom: "6%"
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
});

