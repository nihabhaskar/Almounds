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
    const [isRefreshing, setIsRefreshing] = useState(false);

    useFocusEffect(
        React.useCallback(() => {
            setIsRefreshing(true);
            let apiBaseUrl: string = '/api/loads/getassignedloads';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                setAllLoads(response.data.loads.filter(item => item.assigned_to))
                setPartialLoads(response.data.loads.filter(item => item.assigned_to));
            })
            setIsRefreshing(false);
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

    const onRefresh = async () => {
        setIsRefreshing(true);
        let apiBaseUrl: string = '/api/loads/getassignedloads';
        api.get(apiBaseUrl)
        .then(
        function(response) {
            setAllLoads(response.data.loads.filter(item => item.assigned_to))
            setPartialLoads(response.data.loads.filter(item => item.assigned_to));
        })
        setIsRefreshing(false);
    }

    return (
        <View style={styles.topview}>
            <Header {...props} name="View Assignments" type="md-menu"/>
            <SearchBar value={search} onChangeText={(text) => updateFilter(text)} />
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
                        style={{marginBottom: "18%"}}
                        renderItem={({ item }) => ( 
                            <ListItem 
                                chevron={{color: 'black'}}
                                title={`Load number ${item.loadinfo_id}`}
                                subtitle={`${item.assigned_to}`}
                                onPress={() => goToNextScreen(item)}
                            />)}
                        ItemSeparatorComponent = { FlatListItemSeparator }
                    />
                </List>
            </ScrollView>
        </View>
    );
}

let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    topview: {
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
      padding: 10,
      fontSize: 18,
      height: 44,
    }
});
