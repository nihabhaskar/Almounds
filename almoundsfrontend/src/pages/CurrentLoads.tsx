import React from 'react';
import {StyleSheet, View, Text, Alert, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Button, Form, Label, List, Item } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
//import { Table, TableWrapper, Row, Rows, Cell } from 'react-native-table-component';
import Header from '../components/Header';
import { styles } from '../style/CurrentLoadsStyle'
import { useState } from 'react';

export default function CurrentLoads(props) { 


    // Needs to be changed so that a row can be dynamically added everytime there is a new load
    // TODO: calculate using React.useEffect() for full functionality
    const [search, setSearch] = useState("");
    const [allLoads, setAllLoads] = useState([
        {
          time: '555',
          almond: 'Verdona',
          field: 'North',
          grower: 'Nick',
          huller: '234567',
        },
        {
          time: '1026',
          almond: 'Marcona',
          field: 'South',
          grower: 'Savannah',
          huller: '34567',
        },
        {
            time: '1247',
            almond: 'Verdona',
            field: 'Haupt',
            grower: 'Nandini',
            huller: '1234567',
        },
      ]);
    const [partialLoads, setPartialLoads] = useState([
        {
          time: '555',
          almond: 'Verdona',
          field: 'North',
          grower: 'Nick',
          huller: '234567',
        },
        {
          time: '1026',
          almond: 'Marcona',
          field: 'South',
          grower: 'Savannah',
          huller: '34567',
        },
        {
            time: '1247',
            almond: 'Verdona',
            field: 'Haupt',
            grower: 'Nandini',
            huller: '1234567',
        },
      ]);

    // TODO: need to be completed for functionality
    const onSelect = (value) => {
        props.navigation.navigate('Enter Final Weight');
    };

    const FlatListItemSeparator = () => {
        return (
              <View
                style={styles.dividers}
              />
            );
    }

    // Search by the huller id
    const updateSearch = (text) => {
        setSearch(text);
        // TODO: change for complete functionality
        setPartialLoads(allLoads.filter(function(load){
            const itemData = load.huller.toString().toUpperCase();
            const textData = text.trim().toUpperCase();
            return itemData.startsWith(textData);
        }))
    }

    return (
        <View style={styles.container}>
            <Header {...props} name="Current Loads" type="md-menu"/>
            <SearchBar placeholder={"Search by Huller Ticket"} value={search} onChangeText={(text) => updateSearch(text)}/>
            <List>
            <FlatList
                data={partialLoads.sort((a,b) => a.time.toString().localeCompare(b.time.toString()))}
                renderItem={({ item }) => ( 
                    <ListItem 
                        chevron={{color: 'black'}}
                        title={`Huller ID: ${item.huller}`} 
                        subtitle={`Grower: ${item.grower}\nField: ${item.field}\nAlmond: ${item.almond}`} 
                        onPress={() => onSelect(item)} 
                    />)}
                keyExtractor={item => item.huller}
                ItemSeparatorComponent = { FlatListItemSeparator }
            />
            </List>
        </View>
    );
};


