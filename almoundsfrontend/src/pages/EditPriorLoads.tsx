import React, { useState } from 'react';
import {StyleSheet, View, Text, Alert, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Button, Form, Label, List, Item } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
import Header from '../components/Header';
import { styles } from '../style/EditPriorLoadsStyle';
import api from '../conf';
import { useFocusEffect } from '@react-navigation/native';


export default function EditPriorLoads(props) { 

    const [search, setSearch] = useState('');
    const [allLoads, setAllLoads] = useState([]);
    const [partialLoads, setPartialLoads] = useState([]);

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/loads/getallloads';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                setAllLoads(response.data.loads);
                setPartialLoads(response.data.loads);
            })
        }, [])
    );

    const onSelect = (item) => {
        updateSearch("");
        setSearch("");
        console.log(item.date_entered);
        props.navigation.navigate('Edit Load', {loadToEdit: item});
    };

    const FlatListItemSeparator = () => {
        return (
              <View
                style={styles.dividers}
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

    return (
        <View style={styles.container}>
            <Header {...props} name="Edit Loads" type="md-menu"/>
            <SearchBar inputStyle={styles.title} placeholder={"Search by Huller Ticket"} value={search} onChangeText={(text) => updateSearch(text)}/>
            <List>
                <FlatList
                    keyExtractor={item => item.huller_ticket.toString()}
                    data={partialLoads.sort((a,b) => b.date_entered.toString().localeCompare(a.date_entered.toString()))}
                    renderItem={({ item }) => ( 
                        <ListItem 
                            chevron={{color: 'black'}}
                            title={`Huller ID: ${item.huller_ticket}`} 
                            titleStyle={styles.title}
                            subtitle={`Grower: ${item.grower}\nHandler: ${item.handler}\nAlmond Type: ${item.almond_type}`} 
                            subtitleStyle={styles.subtitle}
                            onPress={() => onSelect(item)} 
                        />)}
                    ItemSeparatorComponent = { FlatListItemSeparator }
                />
            </List>
        </View>
    );
};