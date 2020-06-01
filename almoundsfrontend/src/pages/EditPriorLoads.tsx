import React, { useState } from 'react';
import {StyleSheet, View, RefreshControl, ScrollView, FlatList, Dimensions} from 'react-native';
import { List } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
import Header from '../components/Header';
import api from '../conf';
import { useFocusEffect } from '@react-navigation/native';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Quicksand-Medium",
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
    item: {
      padding: .011 * height,
      height: .049 * height,
      fontSize: .016 * height
    },
});


export default function EditPriorLoads(props) { 

    const [search, setSearch] = useState('');
    const [allLoads, setAllLoads] = useState([]);
    const [partialLoads, setPartialLoads] = useState([]);
    const [refreshing, setRefreshing] = useState(true);
    const [isLoaded] = useFonts(customFonts);

    useFocusEffect(
        React.useCallback(() => {
            let loads = [];
            let apiBaseUrl: string = '/api/loads/getallloads';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                for(var i = 0; i < response.data.loads.length; i++) {
                    if(response.data.loads[i].is_dropped_off) {
                        loads.push(response.data.loads[i]);
                    }
                }
                setAllLoads(loads);
                setPartialLoads(loads);
                setRefreshing(false);
            })
        }, [])
    );

    const onSelect = (item) => {
        updateSearch("");
        setSearch("");
        props.navigation.navigate('Edit Load', {loadToEdit: item});
    };

    const FlatListItemSeparator = () => {
        return (
              <View
                style={styles.seperator}
              />
            );
    }

    const updateSearch = (text) => {
        setSearch(text);
        setPartialLoads(allLoads.filter(function(load){
            const itemData = load.huller_ticket.toString().toUpperCase();
            const textData = text.trim().toUpperCase();
            return itemData.startsWith(textData);
        }))
    }

    const onRefresh = async () => {
        setRefreshing(true);

        let loads = [];
        let apiBaseUrl: string = '/api/loads/getallloads';
        api.get(apiBaseUrl)
        .then(
        function(response) {
            for(var i = 0; i < response.data.loads.length; i++) {
                if(response.data.loads[i].is_dropped_off) {
                    loads.push(response.data.loads[i]);
                }
            }
            setAllLoads(loads);
            setPartialLoads(loads);
        })

        setRefreshing(false);
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={styles.topview}>
                <Header {...props} name="Edit Loads" type="md-menu"/>
                <SearchBar inputStyle={styles.text} placeholder={"Search by Huller Ticket"} value={search} onChangeText={(text) => updateSearch(text)}/>
                <ScrollView refreshControl={
                    <RefreshControl 
                        refreshing={refreshing}
                        onRefresh={() => onRefresh()}
                    />
                }>           
                    <List>
                        <FlatList
                            keyExtractor={item => item.huller_ticket.toString()}
                            data={partialLoads.sort((a,b) => b.date_entered.toString().localeCompare(a.date_entered.toString()))}
                            renderItem={({ item }) => ( 
                                <ListItem 
                                    chevron={{color: 'black'}}
                                    title={`Huller Ticket: ${item.huller_ticket}`} 
                                    titleStyle={styles.bold}
                                    subtitle={`Grower: ${item.grower}\nHandler: ${item.handler}\nVariety: ${item.almond_type}`} 
                                    subtitleStyle={styles.text}
                                    onPress={() => onSelect(item)} 
                                />)}
                            ItemSeparatorComponent = { FlatListItemSeparator }
                        />
                    </List>
                </ScrollView>
            </View>
        );
    };
};