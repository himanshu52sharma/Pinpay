import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { getData } from "../API";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useFocusEffect, useNavigation } from "@react-navigation/native";
const services = [
    { id: '1', name: 'Electricity', icon: 'lightbulb-outline' },
    { id: '2', name: 'Fastag', icon: 'car' },
    { id: '3', name: 'Lpg', icon: 'gas-cylinder' },
    { id: '4', name: 'Postpaid', icon: 'cellphone' },
    { id: '5', name: 'Education Fee', icon: 'school-outline' },
    { id: '6', name: 'Emi', icon: 'percent-outline' },
    { id: '7', name: 'Credit Card', icon: 'credit-card-outline' },
    { id: '8', name: 'Housing', icon: 'home-outline' },
    { id: '9', name: 'Hospital Bills', icon: 'hospital-building' },
    { id: '10', name: 'Subscription', icon: 'play-circle-outline' },
    { id: '11', name: 'Club Assoc', icon: 'account-group-outline' },
    { id: '12', name: 'Tax', icon: 'file-document-outline' },
    { id: '13', name: 'Municipality', icon: 'city-variant-outline' },
    { id: '14', name: 'Insurance', icon: 'shield-check-outline' },
    { id: '15', name: 'Google Play', icon: 'google-play' },
    { id: '16', name: 'Water', icon: 'water-outline' },
    { id: '17', name: 'Gas', icon: 'fire' },
    { id: '18', name: 'Cable', icon: 'television' },
    { id: '19', name: 'Broadband', icon: 'wifi' },
    { id: '20', name: 'Landline', icon: 'phone-outline' },
];


function FinanceList() {
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [financeListData, setFinanceListData] = useState([]);
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            
            const response = await getData(`api/service/list?isShow=true&section=finance`);
            
            const data = response?.Data?.finance;
            console.log('dataaaa....',data)
            setFinanceListData(data)
            setLoading(false);
        }
        fetchData();

    }, [])

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={()=>navigation.navigate('SelectBillScreen')} style={styles.card}>
            <Icon name={item.icon} size={28} color="#007BFF" />
            <Text style={styles.cardText}>{item.name}</Text>
        </TouchableOpacity>
    );
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconview}>
                    <Icon name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Bill Payments</Text>
            </View>
            <FlatList
                data={financeListData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={4}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContainer}
            />
        </SafeAreaView >
    )


}
export default FinanceList;
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f9ff" },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#223266',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    headerText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 12,
    },

    listContainer: {
        padding: 10,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    card: {
        width: 80,
        height: 80,
        borderTopWidth: 0.5,
        borderLeftColor: "grey",
        borderTopColor: 'grey',
        borderLeftWidth: 0.5,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#007BFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 5,
        backgroundColor: '#fff',
    },
    cardText: {
        fontSize: 12,
        marginTop: 6,
        textAlign: 'center',
        color: '#333',
    },
    iconview: {
        width: "30%"
    }
})