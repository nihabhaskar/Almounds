import React from 'react';
import { useFonts } from '@use-expo/font';
import { StyleSheet, Dimensions, View } from 'react-native';
import { Header, Left, Body, Title, Right } from 'native-base';
import { AppLoading } from 'expo';
import { Tooltip, Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { AuthContext } from '../navigation/context';


const customFonts = {
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

const styles = StyleSheet.create({
    button: {
        paddingLeft: 20,
        paddingRight: 20,
    },
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        //alignItems: 'flex-start',
    },
    text: {
        paddingRight: 20,
        paddingLeft: 20,
        flex: 10,
    },
    title: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.03 * height,
        width: '100%',
        paddingBottom: 20,
    },
    subtitle: {
        fontFamily: 'Quicksand-Medium',
        fontSize: 0.02 * height,
        width: '85%',
        alignSelf: 'center',
        paddingLeft: 10,
    },
    name: {
        borderStyle: 'solid',
        borderColor: 'black',
    },
    header: {
        fontFamily: 'Quicksand-Bold',
    }
  });

export default function MyHeader(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);


    const [isLoaded] = useFonts(customFonts);

    function Container() {
        if (props.add) { //2
            return (
                <Tooltip height={130} backgroundColor="#a0a1a3" width={250} popover={<Key/>}>
                    <Icon name="information-outline" size={25} />
                </Tooltip>
            )
        }
        if (props.edit) { //3
            return (
                <Tooltip height={160} backgroundColor="#a0a1a3" width={250} popover={<Key/>}>
                    <Icon name="information-outline" size={25} />
                </Tooltip>
            )
        }
        if (props.move) { //7
            return (
                <Tooltip height={275} backgroundColor="#a0a1a3" width={250} popover={<Key/>}>
                    <Icon name="information-outline" size={25} />
                </Tooltip>
            )
        }
        if (props.manual) { //7
            return (
                <Tooltip height={275} backgroundColor="#a0a1a3" width={250} popover={<Key/>}>
                    <Icon name="information-outline" size={25} />
                </Tooltip>
            )
        } else { //6
            return ( 
                <Tooltip height={250} backgroundColor="#a0a1a3" width={250} popover={<Key/>}>
                    <Icon name="information-outline" size={25} />
                </Tooltip>
            )
        }
    }

    function Key() {
        if (props.add) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>{i18n.t('Key.Key')}</Text>
                    <Icon name="square" size={30} color='#00E509'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Enabled')}</Text>
                    <Icon name="square" size={30} color='#B3B3B3'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Disabled')}</Text>
                </View> 
            )
        }
        if (props.edit) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>{i18n.t('Key.Key')}</Text>
                    <Icon name="square" size={30} color='#EB2E00'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.NotEmpty')}</Text>
                    <Icon name="square" size={30} color='#00E509'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Enabled')}</Text>
                    <Icon name="square" size={30} color='#B3B3B3'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Disabled')}</Text>
                </View> 
            )
        }
        if (props.move) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>{i18n.t('Key.Key')}</Text>
                    <Icon name="numeric" size={30} color='white'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.CurrentElev')}</Text>
                    <Icon name="square" size={30} color='#EB2E00'/>
                    <Text style={styles.subtitle}>100% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E97900'/>
                    <Text style={styles.subtitle}>50-75% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E8C300'/>
                    <Text style={styles.subtitle}>25% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#00E509'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Empty')}</Text>
                    <Icon name="square" size={30} color='#B3B3B3'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Invalid')}</Text>
                    <Icon name="numeric" size={30}/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Elevators')}</Text>
                </View>
            )
        }
        if (props.manual) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>{i18n.t('Key.Key')}</Text>
                    <Icon name="square" size={30} color='#23a9f7'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.CurrentLoc')}</Text>
                    <Icon name="square" size={30} color='#EB2E00'/>
                    <Text style={styles.subtitle}>100% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E97900'/>
                    <Text style={styles.subtitle}>50-75% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E8C300'/>
                    <Text style={styles.subtitle}>25% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#00E509'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Empty')}</Text>
                    <Icon name="square" size={30} color='#B3B3B3'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Invalid')}</Text>
                    <Icon name="numeric" size={30}/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Elevators')}</Text>
                </View>
            )
        } else {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>{i18n.t('Key.Key')}:</Text>
                    <Icon name="square" size={30} color='#EB2E00'/>
                    <Text style={styles.subtitle}>100% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E97900'/>
                    <Text style={styles.subtitle}>50-75% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#E8C300'/>
                    <Text style={styles.subtitle}>25% {i18n.t('Key.Full')}</Text>
                    <Icon name="square" size={30} color='#00E509'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Empty')}</Text>
                    <Icon name="square" size={30} color='#B3B3B3'/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Invalid')}</Text>
                    <Icon name="numeric" size={30}/>
                    <Text style={styles.subtitle}>{i18n.t('Key.Elevators')}</Text>
                </View>
            )
        }
    };

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return(
            <Header style={styles.button}>
                <Left style={{flex: 1}}>
                    { props.type === "menu" ?
                    ( <Icon name={props.type} size={25} onPress={ () => props.navigation.openDrawer() } /> ) :
                    ( <Icon name={props.type} size={25} onPress={ () => props.navigation.goBack()} /> ) }
                </Left>
                <Body style={styles.text}>
                    <Title style={styles.header}>{props.name}</Title>
                </Body>
                <Right style={{flex: 1}}>
                    { props.grid ? (
                        <Container/>
                    ) :
                    (
                        <></>
                    )}
                </Right>
            </Header>
        );
    };
};