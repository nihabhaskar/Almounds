import React from 'react';
import { Form, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/ManageUsersStyle';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';

export default function ManageUsers(props) {
    //current user information
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const onEdit = () => {
        props.navigation.navigate('Edit Users');
    }

    const onAdd = () => {
        props.navigation.navigate('Add User');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('ManageUsers.Header')} type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('ManageUsers.Header')} </Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()}>
                            <Text style={styles.button}>{i18n.t('ManageUsers.Add')} </Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()}>
                            <Text style={styles.button}>{i18n.t('ManageUsers.Edit')} </Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}