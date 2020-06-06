import React, { useState, useReducer } from 'react';
import { View, FlatList, StyleSheet, Dimensions, RefreshControl, ScrollView, Alert, Modal } from 'react-native';
import { SearchBar, ListItem, } from "react-native-elements";
import { List, Text, Form, Label, Item, Input } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import { useFocusEffect } from '@react-navigation/native';
import { AppLoading } from 'expo';
import { useFonts } from '@use-expo/font';
import Spinner from 'react-native-loading-spinner-overlay';
import { showMessage, hideMessage } from "react-native-flash-message";
import { Button } from 'react-native-elements';
import i18n, {changeLocaleLanguage} from '../locales/translations';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
};

export default function ViewAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";
    const { getCurrUser } = React.useContext(AuthContext);
    let currentUser = getCurrUser();
    const [isLoaded] = useFonts(customFonts);

    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    useFocusEffect(
        React.useCallback(() => {
            setIsRefreshing(true)
            let apiBaseUrl: string = '/api/loads/getassignedloads';
            api.get(apiBaseUrl)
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
                setAllLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id))
                setPartialLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id));
                setIsRefreshing(false)
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
            setSearch('');
        }, [])
    );

    const goToNextScreen = (item) => {
        setCurrentItem(item);
        setModal(true);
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
        let apiBaseUrl: string = '/api/loads/getassignedloads';
        await api.get(apiBaseUrl)
        .then(
        async function(response) {
            let currentUser = getCurrUser();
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
            setAllLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id))
            setPartialLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id));
        })
        .catch(function() {
            console.log("This shouldn't happen");
        })
        setSearch('');
    }

    const EmptyText = () => {
        if (search == '') {
            return (
                <View style={styles.emptyView}>
                    <Text style={styles.empty}>{i18n.t('Assignments.NoLoads')}</Text>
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

    const onUnassign = async () => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/loads/canceldropoff'
        let payload: object = {
            id: currentItem.loadinfo_id
        }
        let tempObject = currentItem;
        await api.put(apiBaseUrl, payload)
        setIsRefreshing(true);
        await onRefresh();
        setSpinner(false);
        setCurrentItem(null);
        setModal(false);
        setIsRefreshing(false);
        showMessage({
            message: i18n.t('Assignments.UnSuccess'),
            description: i18n.t('Assignments.Message1') + tempObject.huller_ticket + " from " + currentUser.first_name + " " + currentUser.last_name,
            type: "success"
        });
    }

    const onConfirm = async() => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/loads/confirmdropoff'
        let payload: object = {
            id: currentItem.loadinfo_id
        }
        let tempObject = currentItem;
        await api.put(apiBaseUrl, payload)
        setIsRefreshing(true);
        await onRefresh();
        setSpinner(false);
        setCurrentItem(null);
        setIsRefreshing(false);
        setModal(false);
        showMessage({
            message: i18n.t('Assignments.DropSuccess'),
            description: i18n.t('Assignments.DMessage1') + tempObject.huller_ticket + i18n.t('Assignments.at') + tempObject.cellLocation + i18n.t('Assignments.onGrid') + tempObject.gridLocation,
            type: "success"
        });
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={styles.topview}>
                <Header {...props} name={i18n.t('Assignments.ViewMy')} type="md-menu"/>
                <SearchBar placeholder={i18n.t('Assignments.Search')} inputStyle={styles.text} value={search} onChangeText={(text) => updateFilter(text)} />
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
                                data={partialLoads.sort((a,b) => b.date_entered.toString().localeCompare(a.date_entered.toString()))}
                                renderItem={({ item }) => ( 
                                    <ListItem 
                                        chevron={{color: 'black'}}
                                        titleStyle={styles.bold}
                                        title={`${i18n.t('Assignments.Huller')} ${item.huller_ticket}`}
                                        subtitleStyle={styles.text}
                                        subtitle={`${i18n.t('Assignments.License')} ${item.license_plate}\n${i18n.t('Assignments.AssignedG')} ${item.gridLocation}\n${i18n.t('Assignments.AssignedGC')} ${item.cellLocation}`}
                                        onPress={() => goToNextScreen(item)}
                                    />)}
                                ItemSeparatorComponent = { FlatListItemSeparator }
                                ListEmptyComponent = { isRefreshing ? <Text></Text> : EmptyText }
                            />
                        </List>
                    </ScrollView>
                </View>
                <Modal visible={modal}>
                    <Spinner
                        visible={spinner}
                        textContent={i18n.t('Assignments.Updating')}
                        textStyle={styles.spinnerTextStyle}
                    />
                    <View style={styles.container1}>
                        <Form style={styles.form}>
                            <View style={styles.buttonRow}>
                                <Label style={styles.titleLabel}>{i18n.t('Assignments.AssignedLM')}</Label>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.Huller')}</Label>
                                    <Input placeholder={currentItem ? currentItem.huller_ticket : i18n.t('Assignments.None')} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.AssignedG')}</Label>
                                    <Input placeholder={currentItem ? currentItem.gridLocation : i18n.t('Assignments.None')} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.AssignedGC')}</Label>
                                    <Input placeholder={currentItem ? currentItem.cellLocation : i18n.t('Assignments.None')} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.Assigned')}</Label>
                                    <Input placeholder={currentUser.first_name + " " + currentUser.last_name} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.Grower')}</Label>
                                    <Input placeholder={currentItem ? currentItem.grower : i18n.t('Assignments.None')} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t('Assignments.Variety')}</Label>
                                    <Input placeholder={currentItem ? currentItem.almond_type : i18n.t('Assignments.None')} disabled={true} />
                                </Item>
                                <Button title={i18n.t('Assignments.Confirm')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont1} onPress={() => onConfirm()}/>
                                <Button title={i18n.t('Assignments.Unassign')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont2} onPress={() => onUnassign()}/>
                                <Button title={i18n.t('Assignments.Cancel')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont3} onPress={() => closeModal()}/>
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
    bold: {
        fontFamily: 'Quicksand-Bold',
    },
    empty: {
        fontFamily: 'Quicksand-Medium',
        textAlign: "center"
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
        backgroundColor: "#24E03A",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
      },
    buttonCont2: {
          backgroundColor: "#4DC1F7",
          borderRadius: 0.03 * height,
          height: 0.06 * height,
    },
    buttonCont3: {
          borderRadius: 0.03 * height,
          height: 0.06 * height,
          backgroundColor: "#E03024",
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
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
        width: "100%",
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
        fontSize: 0.1 * width,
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
        fontFamily: "Quicksand-SemiBold",
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
    buttonWrapper: {
        marginTop: "5%",
    },
});
