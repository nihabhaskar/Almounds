import React from 'react';
import {StyleSheet, View, Text, Alert, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Button, Form, Label, List, Item } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
//import { Table, TableWrapper, Row, Rows, Cell } from 'react-native-table-component';
import Header from '../components/Header';
import { styles } from '../style/CurrentLoadsStyle'
import { useState } from 'react';
import api from '../conf';
import { useFocusEffect } from '@react-navigation/native';


export default function CurrentLoads(props) { 

    //const [hull, setHuller] = useState("");


    // Needs to be changed so that a row can be dynamically added everytime there is a new load
    // TODO: calculate using React.useEffect() for full functionality
    const [search, setSearch] = useState("");
    const [allLoads, setAllLoads] = useState([]);
    const [partialLoads, setPartialLoads] = useState([]);


    useFocusEffect(
      React.useCallback(() => {
          let apiBaseUrl: string = '/api/loads/getallloads';
          api.get(apiBaseUrl)
          .then(
          function(response) {
            for (var i = 0; i < response.data.loads.length; i++) {
              if((response.data.load[i].is_dropped_off == true)) {
                  allLoads.push(response.data.loads[i]);
                  partialLoads.push(response.data.loads[i]);
              }
            } 
              //setAllLoads(response.data.loads);
              //console.log(response.data.loads.length);
              //setPartialLoads(response.data.loads);
              //console.log(partialLoads);
          })
      }, [])
  );

  


    // TODO: need to be completed for functionality
    const onSelect = (item) => {
      updateSearch("");
      setSearch("");
      props.navigation.navigate('Enter Final Weigh', {loadToEdit: item});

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


