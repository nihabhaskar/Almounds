import React from 'react';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet,  Modal, Dimensions, ScrollView, SafeAreaView, RefreshControl } from 'react-native';
import { Form, Label, Button, List, Item, Input } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
import { useFonts } from '@use-expo/font';
//import { Table, TableWrapper, Row, Rows, Cell } from 'react-native-table-component';
import Header from '../components/Header';
import { AppLoading } from 'expo';
import { useState } from 'react';
import api from '../conf';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};


//Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  text4: {
    fontFamily: 'Quicksand-Medium',
  },  
    container: {
        flex: 1,
        flexGrow: 1 ,
        backgroundColor: '#fff',
      },
      form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        height: "100%",
      },
      label: {
        alignSelf: 'center',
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
      titleLabel: {
        marginTop: .15 * height,
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
      },
      subTitle: {
        alignSelf: 'center',
        textAlign: 'center',
        fontSize: 0.04 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
      },
      head: { 
        height: .12 * width, 
        backgroundColor: '#f1f8ff',
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap'
      },
      text: { 
        margin: .005 * height,
        fontSize: 0.25 * .15 * width,
        textAlign: 'center',
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        width: "100%",
        alignSelf: 'center',
      },
      title: {
        fontWeight: "bold",
        fontFamily: "Quicksand-Bold",
      },
      btn: { 
        width: .15 * width,
        justifyContent: 'center',
        backgroundColor: '#00BFFF', 
        borderRadius: .004 * height,
        alignSelf: 'center',
      },
      topview: {
        flex:1,
        fontFamily: "Quicksand-Medium",
    },
      btnText: { 
        textAlign: 'center',
        fontSize: 0.25 * 58,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
      },
      dividers: {
        height: .0011 * height,
        width: "100%",
        backgroundColor: "#000",
      },
      subtitle: {
        fontFamily: "Quicksand-Medium",
      }

    });


export default function CurrentLoads(props) { 

    //const [hull, setHuller] = useState("");
    const [isLoaded] = useFonts(customFonts);

    // Needs to be changed so that a row can be dynamically added everytime there is a new load
    // TODO: calculate using React.useEffect() for full functionality
    const [search, setSearch] = useState("");
    const [allLoads, setAllLoads] = useState([]);
    const [partialLoads, setPartialLoads] = useState([]);
    const [isRefreshing, setIsRefreshing] = useState(false);

     // For language
     const { getCurrUser } = React.useContext(AuthContext);
     let user = getCurrUser();
     changeLocaleLanguage(user.language)

    useFocusEffect(
      React.useCallback(() => {
          setIsRefreshing(true);
          let apiBaseUrl: string = '/api/loads/getloadsmissingfinalweight';
          api.get(apiBaseUrl)
          .then(
          function(response) {
              setAllLoads(response.data.loads);
             // console.log(response.data.loads);
              setPartialLoads(response.data.loads);
              //console.log(partialLoads);
              setIsRefreshing(false);

          })
          .catch(function() {
            console.log("This shouldn't happen");
        })
      }, [])
  );

  const onRefresh = async () => {
    setIsRefreshing(true)
    let apiBaseUrl: string = '/api/loads/getloadsmissingfinalweight';
    await api.get(apiBaseUrl)
    .then(
        async function(response) {
            setAllLoads(response.data.loads)
            setPartialLoads(response.data.loads);
            setIsRefreshing(false);

    })
    .catch(function() {
      console.log("This shouldn't happen");
    })
}

const EmptyText = () => {
  if (search == '') {
      return (
          <View style={styles.emptyView}>
              <Text style={styles.empty}>{i18n.t('EnterFinalWeight.EmptyText')}</Text>
          </View>
      )
  }
  return (
      <Text></Text>
  )
}

  


    // TODO: need to be completed for functionality
    const onSelect = (item) => {
      updateSearch("");
      setSearch("");
      props.navigation.navigate('Enter Final Weight', {loadToEdit: item});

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
            const itemData = load.huller_ticket.toString().toUpperCase();
            const textData = text.trim().toUpperCase();
            return itemData.startsWith(textData);
        }))
    }
    
    if (!isLoaded) {
      return <AppLoading/>
    } else {
      return (

          <View style={styles.container}>
              <Header {...props} name={i18n.t('EnterFinalWeight.CurrentLoads')} type="md-menu"/>
              <SearchBar inputStyle={styles.text4} placeholder={i18n.t('EnterFinalWeight.Search')} value={search} onChangeText={(text) => updateSearch(text)}/>
              <View style={styles.topview}>
                  <ScrollView refreshControl={
                      <RefreshControl 
                          refreshing={isRefreshing}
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
                          title={`${i18n.t('EnterFinalWeight.HullerTicket')} ${item.huller_ticket}`} 
                          titleStyle={styles.title}
                          subtitle={`${i18n.t('EnterFinalWeight.Grower')} ${item.grower}\n${i18n.t('EnterFinalWeight.Handler')}  ${item.handler}\n${i18n.t('EnterFinalWeight.Variety')}  ${item.almond_type}`} 
                          subtitleStyle={styles.subtitle}
                          onPress={() => onSelect(item)} 
                      />)}
                  ItemSeparatorComponent = { FlatListItemSeparator }
                  ListEmptyComponent = { isRefreshing ? <Text></Text> : EmptyText }

              />
              </List>
              </ScrollView>
              </View>
          </View>
      );
  };
};
