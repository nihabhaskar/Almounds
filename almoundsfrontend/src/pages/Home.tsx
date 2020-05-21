import React, { useState, useEffect } from 'react';
import { useFonts } from '@use-expo/font';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions } from 'react-native';
import { AuthContext } from '../navigation/context';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
    },
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        bottom: "50%",
    },
    overlay: {
        marginTop:'11%',
    },
    item1: {
        backgroundColor: '#15C60C',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    item2: {
        backgroundColor: '#F8C80F',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    item3: {
        backgroundColor: '#F8820F',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    item4: {
        backgroundColor: '#F22019',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        margin: 1,
        height: (width - (0.03 * width)) / 9, // approximate a square
    },
    itemInvisible: {
        backgroundColor: 'transparent',
    },
    itemText: {
        color: '#fff',
    },
    container: {
        flex: 10,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
    },
    container4: {
        flex: 1,
        marginVertical: 0.03 * width,
        marginHorizontal: 0.03 * width,
        justifyContent: 'center',
        textAlign: 'center',
        marginBottom: 0.2 * height,
    },
    container1: {
        flex: 1,
        width: "60%",
        alignSelf: 'center',
    },
    container2: {
        flex: 1,
        width: "90%",
        justifyContent: 'center',
        alignSelf: 'center',
        textAlign: 'center',
        fontFamily: 'Quicksand-Medium',
        fontSize: 0.1 * width,
    }
});

export default function Home(props) { 
    // Font
    const [isLoaded] = useFonts(customFonts);
    
    // User Information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // Grid Information
    const [gridOptions, setGridOptions] = useState([]);
    const [gridSelected, setGridSelected] = useState(false);
    const [grid, setGrid] = useState({});
    const [gridName, setGridName] = useState('');
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(0);

    // Rerender when we navigate to the page
    useEffect(() => {
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        async function getGrid () {
            api.get(apiBaseUrl)
            .then( function(response) {
                setGridOptions([]);
                console.log(response.data.grids);
                for (let i = 0; i < response.data.grids.length; i++) {
                    setGridOptions(gridOptions.concat({value: response.data.grids[i].location, rows: response.data.grids[i].rows, cols: response.data.grids[i].columns}));
                }
                console.log("Got correct grids");
            })
            .catch(function(error) {
                console.log("No existing grids");
            })
        } ;
        getGrid();  
    }, []);

    function chooseGrid (value, index, data) {
        setGridSelected(value);
        setRows(data[index].rows);
        setCols(data[index].cols);
        let apiBaseUrl = '/api/gridCell/findallcellsofgrid';
        async function getCells() {
            api.get(apiBaseUrl)
            .then ( function(response) {
                console.log(response.data);
                console.log("here");
            })
            .catch ( function(error) {
                console.log("sad");
            })
        };
        getCells();
    }

    const onSelect = () => {
        props.navigation.navigate('Load Info', {row: 9, col: 10})
    };

    // all from the database
    const data = [
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 1}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 1}, {full: 2}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 1}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 1}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 1}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 4}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 4}, {full: 2}, {full: 4}, {full: 1}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 3}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 1}, {full: 2}, {full: 2}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 3}, {full: 2}, {full: 4}, {full: 4}, 
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 3}, 
    ];

    const renderItem = ({item}) => {
        let picker = (item.full == 1 ? (styles.item1) : 
            (item.full == 2 ? (styles.item2) : 
            (item.full == 3 ? (styles.item3) :
            ((styles.item4)))) 
        );
        return (
            <TouchableOpacity style={picker} onPress={() => onSelect()}></TouchableOpacity>
        );
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        if (!gridSelected) {
            return (
            <View style={{flex: 1}}>
                <Header {...props} name="Home" type="md-menu"/>
                <View style={styles.container1}>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                </View>
                <View style={styles.container4}>
                    <Text style={styles.container2}>Hi, {user.first_name}!{"\n"}Please select a grid to proceed!</Text>
                </View>  
            </View>
            );
        } else {
            return (
                <View style={{flex: 1}}>
                    <Header {...props} name="Home" type="md-menu"/>
                    <View style={styles.container1}>
                        <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridOptions} onChangeText={chooseGrid} />
                    </View>
                    <View style={styles.container}>
                        <FlatList data={data} style={styles.container} key={cols} numColumns={cols} renderItem={renderItem}/>
                    </View>  
                </View>
            );
        }
    };
}