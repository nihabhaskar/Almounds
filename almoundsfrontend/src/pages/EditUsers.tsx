import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List } from 'native-base';
import { styles } from '../style/EditUsersStyle';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import i18n from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';

export default function EditUsers(props) {
    const [partialUser, setPartialUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [search, setSearch] = useState('');

    const { getCurrUser } = React.useContext(AuthContext);

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/users/getallusers';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                let currentUser = getCurrUser();
                setAllUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
                setPartialUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
            })
        }, [])
    );

    const goToNextScreen = (item) => {
        props.navigation.navigate('Edit User', {userToEdit: item})
    }

    const updateFilter = (text) => {
        setSearch(text);
        setPartialUsers(allUsers.filter(function(user){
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
            <Header {...props} name={i18n.t('EditUsers.Header')} type="md-arrow-round-back"/>
            <SearchBar value={search} onChangeText={(text) => updateFilter(text)} />
            <List>
                <FlatList
                    keyExtractor={item => item.first_name.toString()}
                    data={partialUser.sort((a, b) => a.first_name.toLowerCase().toString().localeCompare(b.first_name.toLowerCase()))}
                    renderItem={({ item }) => ( 
                        <ListItem 
                            chevron={{color: 'black'}}
                            title={`${item.first_name} ${item.last_name}`} 
                            onPress={() => goToNextScreen(item)} 
                        />)}
                    ItemSeparatorComponent = { FlatListItemSeparator }
                />
            </List>
        </View>
    );
};