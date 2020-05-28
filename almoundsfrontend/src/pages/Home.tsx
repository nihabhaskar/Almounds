import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import {AuthContext} from '../navigation/context';
import { Dropdown } from 'react-native-material-dropdown';
import { Form, Button } from 'native-base';
import Header from '../components/Header';
import { styles } from '../style/HomeStyle';
import i18n, {changeLocaleLanguage} from '../locales/translations';


export default function Home(props) { 
    const { getCurrUser } = React.useContext(AuthContext);
    const [grid, setGrid] = React.useState('');
    let user = getCurrUser();
    changeLocaleLanguage(user.language)

    let gridData = [{
        value: 'North',
        }, {
        value: 'South',
        }, {
        value: 'Haupt',
        }];

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('Home.Header')} type="md-menu"/>
            <View style={styles.container}>
                <Text>hi {user.first_name}</Text>
                <Button onPress={() => {props.navigation.navigate('Load Info')}} >
                    <Text>Load Info</Text>
                </Button>
            </View>
        </View>
    );
};
/*
<Form style={styles.form}>
                    <Dropdown style={styles.label} label='Grower' data={gridData} onChangeText={(value) => setGrid(value)} />
                </Form>
                */