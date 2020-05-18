import React, {useState, useEffect, useRef} from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { AuthContext } from '../navigation/context';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';
import { styles } from '../style/HomeStyle';
import api from '../conf';

export default function Home(props) { 
    // User Information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    const menuRef = useRef();

    // Grid Information
    const [gridsData, setGridsData] = useState([]);
    const [gridSelected, setGridSelected] = useState(false);
    const [grid, setGrid] = useState({});
    const [gridName, setGridName] = useState('');
    const [rows, setRows] = useState(0);
    const [cols, setCols] = useState(9);

    // Rerender when we navigate to the page
    useEffect(() => {
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        api.get(apiBaseUrl)
        .then(
            function(response) {
                setGridsData([]);
                for (let i = 0; i < response.data.grids.length; i++) {
                    setGridsData(gridsData.concat({value: response.data.grids[i].location, rows: response.data.grids[i].rows}));
                }
            }
        ).catch(function() {
            console.log("No existing grids");
        })
    }, []);

    const chooseGrid = (text) => {
        setGridSelected(true);
        setGrid(text);
        console.log(menuRef.selectedItem());
    }
    const onSelect = () => {
        props.navigation.navigate('Load Info')
    };

    // all from the database
    const data = [
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 4},
        {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, {full: 2}, 
        {full: 2}, {full: 1}, {full: 4}, {full: 4}, {full: 3}, {full: 2}, {full: 2}, {full: 2}, {full: 2},
    ];

    const renderItem = ({item}) => {
        let picker = (item.full == 1 ? (styles.item1) : 
            (item.full == 2 ? (styles.item2) : 
            (item.full == 3 ? (styles.item3) :
            ((styles.item4)))) 
        );
        return (
            <TouchableOpacity style={picker} onPress={() => onSelect()}>
            </TouchableOpacity>
        );
    }

    if (!gridSelected) {
        return (
        <View style={{flex: 1}}>
            <Header {...props} name="Home" type="md-menu"/>
            <View style={styles.container1}>
                <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} ref={menuRef} label='Grid Selection' data={gridsData} onChangeText={(text) => chooseGrid(text)} />
            </View>
            <View style={styles.container4}>
                <Text style={styles.container2}>Please select a grid to proceed!</Text>
            </View>  
        </View>
        );
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Home" type="md-menu"/>
                <View style={styles.container1}>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridsData} onChangeText={(text) => chooseGrid(text)} />
                </View>
                <View style={styles.container}>
                    <FlatList data={data} style={styles.container} renderItem={renderItem} numColumns={cols}/>
                </View>  
            </View>
        );
    }
};

// inshell vs outshell - enter a load or edit a load