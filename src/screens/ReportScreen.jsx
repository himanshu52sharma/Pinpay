import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import RechargeTabScreen from '../screens/RechargeTabScreen'
import DTHTabScreen from "../screens/DTHTabScreen"
import BillTabScreen from "../screens/BillTabScreen"
import DepositTabScreen from '../screens/DepositTabScreen'
import LedgerBookTabScreen from '../screens/LedgerBookTabScreen'
const Tab = createMaterialTopTabNavigator();

const NoData = () => {
    return (
        <View style={styles.noDataContainer}>
            <Image
                source={require('../Assets/nodata.png')} // your illustration image
                style={styles.noDataImage}
                resizeMode="contain"
            />
            <Text style={styles.noDataText}>No Data Found</Text>
        </View>
    );
};


function ReportScreen() {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Icon name="arrow-back" size={24} color="#fff" />
                <Text style={styles.headerTitle}>Reports</Text>
            </View>

            {/* Tabs */}
            <Tab.Navigator
                screenOptions={{
                    tabBarScrollEnabled: true, 
                    tabBarItemStyle: {
                        width: 110, 
                    },
                    tabBarLabelStyle: {
                        textTransform: 'none', 
                        fontSize: 14,
                        flexWrap: 'nowrap',
                    },
                    tabBarIndicatorStyle: {
                        backgroundColor: '#223266',
                    },
                   
                }}
            >
                <Tab.Screen name="Recharges" component={RechargeTabScreen} />
                <Tab.Screen name="DTH" component={DTHTabScreen} />
                <Tab.Screen name="Bills" component={BillTabScreen} />
                <Tab.Screen name="Deposits" component={DepositTabScreen} />
                <Tab.Screen name="Ledger Book" component={LedgerBookTabScreen} />
            </Tab.Navigator>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: {
        backgroundColor: '#223266',
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 10,
    },
    noDataContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    noDataImage: {
        width: 180,
        height: 180,
    },
    noDataText: {
        marginTop: 15,
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
});
export default ReportScreen;