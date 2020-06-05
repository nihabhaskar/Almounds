import React, { useState } from 'react';
import { View, FlatList, Dimensions, StyleSheet, ScrollView, RefreshControl} from 'react-native';
import { SearchBar, ListItem } from "react-native-elements";
import { List } from 'native-base';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import i18n from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
};

let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    topview: {
        flex:1,
        fontFamily: "Quicksand-Medium",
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
      padding: 10,
      fontSize: 18,
      height: 44,
    },
    title: {
        fontWeight: "bold",
        fontFamily: "Quicksand-Bold",
    },
    subtitle: {
        fontFamily: "Quicksand-Medium",
    }
})

export default function EditUsers(props) {
    const [partialUser, setPartialUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [refreshing, setRefreshing] = useState(true);

    const [isLoaded] = useFonts(customFonts);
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
                setRefreshing(false);
            })
            .catch(function() {
                console.log("This shouldn't happen");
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

    const onRefresh = async () => {
        setRefreshing(true);

        let users = [];
        let apiBaseUrl: string = '/api/users/getallusers';
        api.get(apiBaseUrl)
        .then(
        function(response) {
            let currentUser = getCurrUser();
                setAllUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
                setPartialUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
                setRefreshing(false);
        })
        .catch(function() {
            console.log("This shouldn't happen");
        })

        setRefreshing(false);
    }

    if (!isLoaded) {
        return <AppLoading/>; 
    }return (
        <View style={styles.topview}>
            <Header {...props} name={i18n.t('EditUsers.Header')} type="md-arrow-round-back"/>
            <SearchBar inputStyle={styles.text} value={search} placeholder={i18n.t('EditUsers.Search')} onChangeText={(text) => updateFilter(text)} />
            <ScrollView refreshControl={
                    <RefreshControl 
                        refreshing={refreshing}
                        onRefresh={() => onRefresh()}
                    />
                }>  
                <List>
                    <FlatList
                        keyExtractor={item => item.first_name.toString()}
                        data={partialUser.sort((a, b) => a.first_name.toLowerCase().toString().localeCompare(b.first_name.toLowerCase()))}
                        renderItem={({ item }) => ( 
                            <ListItem 
                                chevron={{color: 'black'}}
                                titleStyle={styles.text}
                                title={`${item.first_name} ${item.last_name}`} 
                                onPress={() => goToNextScreen(item)}
                            />)}
                        ItemSeparatorComponent = { FlatListItemSeparator }
                    />
                </List>
            </ScrollView>
        </View>
    );
};