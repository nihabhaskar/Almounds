import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Drawer } from 'react-native-paper';
import { DrawerItem } from '@react-navigation/drawer';
import { styles } from '../style/NavigationStyle';

export default function DrawerComponent(props) {
    return (
        <View>
            <Drawer.Section style={styles.bottomSection}>
            <DrawerItem
                icon={({color, size}) =>(
                    <Icon 
                        name="exit-to-app"
                        color={color}
                        size={size} />
                )}
                label="Log Out" 
                onPress={() => {}}/>
            </Drawer.Section>
        </View>
    );
}
