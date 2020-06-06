import React from 'react';
import {StyleSheet, View, Text, Alert, TouchableOpacity, RefreshControl, Dimensions, ScrollView, FlatList } from 'react-native';
import { Button, Form, Label, List, Item } from 'native-base';
import { SearchBar, ListItem } from "react-native-elements";
import Header from '../components/Header';
import { useState } from 'react';
import api from '../conf';
import { useFocusEffect } from '@react-navigation/native';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { AuthContext } from '../navigation/context';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

// Fonts imported from ttf files. 
const customFonts = {
  'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
  'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
  'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
};

// Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;


export const styles = StyleSheet.create({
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
  topview: {
    flex:1,
    fontFamily: "Quicksand-Medium",
  },
  label: {
    alignSelf: 'center',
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
  text4: {
    fontFamily: 'Quicksand-Medium',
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
  btn: { 
    width: .15 * width,
    justifyContent: 'center',
    backgroundColor: '#00BFFF', 
    borderRadius: .004 * height,
    alignSelf: 'center',
  },
  btnText: { 
    textAlign: 'center',
    fontSize: 0.25 * 58,
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
    alignItems: 'center',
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
  dividers: {
    height: .0011 * height,
    width: "100%",
    backgroundColor: "#000",
  },
  title: {
    fontWeight: "bold",
    fontFamily: "Quicksand-Bold",
  },
  subtitle: {
    fontFamily: "Quicksand-Medium",
  }
});



export default function ManualOverride(props) { 
  const [isLoaded] = useFonts(customFonts);

    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language)

    const [search, setSearch] = useState("");
    const [allLoads, setAllLoads] = useState([]);
    const [partialLoads, setPartialLoads] = useState([]);
    const [isRefreshing, setIsRefreshing] = useState(false);
    
    let currCell = null;



    useFocusEffect(
      React.useCallback(() => {
        setIsRefreshing(true);
          let apiBaseUrl: string = '/api/loads/getunassignedloads';
          api.get(apiBaseUrl)
          .then(
          function(response) {
              setAllLoads(response.data.loads);
              setPartialLoads(response.data.loads);
              setIsRefreshing(false);
          })
          .catch(function() {
            console.log("This shouldn't happen");
        })
      }, [])
  );

  const onRefresh = async () => {
    setIsRefreshing(true)
    let apiBaseUrl: string = '/api/loads/getunassignedloads';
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
              <Text style={styles.empty}>{i18n.t('ObtainAssignment.EmptyText')}</Text>
          </View>
      )
  }
  return (
      <Text></Text>
  )
}

  // Find a load
  async function findLoad(cellId) {
    let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
    let payload: object = {
        params: {
            id: cellId,
        }
    }
    await api.get(apiBaseUrl, payload)
        .then( function(response) {
            currCell = response.data.grid_cell;
            console.log("Grid cell found");
        })
        .catch( function(error) {
            console.log("No grid cell with this ID");
    });
}

  


    // TODO: need to be completed for functionality
    async function onSelect(item) {
      updateSearch("");
      setSearch("");
      await findLoad(item.cell);

      props.navigation.navigate('Change Location', {loadToEdit: item, gridId: currCell.grid});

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
              <Header {...props} name={i18n.t('ChangeLocation.ManualOverride')} type="md-menu"/>
              <SearchBar inputStyle={styles.text4} placeholder={i18n.t('ChangeLocation.Search')} value={search} onChangeText={(text) => updateSearch(text)}/>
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
                          title={`${i18n.t('ChangeLocation.HullerTicket')} ${item.huller_ticket}`} 
                          titleStyle={styles.title}
                          subtitle={`${i18n.t('ChangeLocation.Grower')} ${item.grower}\n${i18n.t('ChangeLocation.Handler')}  ${item.handler}\n${i18n.t('ChangeLocation.Variety')}  ${item.almond_type}`} 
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