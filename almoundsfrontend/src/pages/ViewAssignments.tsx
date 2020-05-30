import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import i18n from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';

export default function ViewAssignments(props) { 
    const [partialLoads, setPartialLoads] = useState([]);
    const [allLoads, setAllLoads] = useState([]);
    const [search, setSearch] = useState('');

    const { getCurrUser } = React.useContext(AuthContext);

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/loads/getassignedloads';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                let currentUser = getCurrUser();
                setAllLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id))
                setPartialLoads(response.data.loads.filter(item => item.assigned_to === currentUser.id));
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
            <Header {...props} name="View Assignments" type="md-menu"/>
            <SearchBar value={search} onChangeText={(text) => updateFilter(text)} />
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
