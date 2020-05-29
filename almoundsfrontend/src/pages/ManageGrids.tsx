import React from 'react';
import { Form, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/ManageGridsStyle';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';

export default function ManageGrids(props) {
    //current user information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const onEdit = () => {
        props.navigation.navigate('Edit Grids');
    }

    const onAdd = () => {
        props.navigation.navigate('Add Grid');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('ManageGrids.Header')} type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('ManageGrids.Header')}</Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()}>
                            <Text style={styles.button}>{i18n.t('ManageGrids.Add')}</Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()}>
                            <Text style={styles.button}>{i18n.t('ManageGrids.Edit')}</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}