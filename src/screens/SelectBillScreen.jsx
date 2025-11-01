// SelectBillerScreen.js
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useFocusEffect, useNavigation } from "@react-navigation/native";

const billers = [
    { id: '1', name: 'Adani Electricity Mumbai Limited', logo: require('../Assets/refer.png') },
    { id: '2', name: 'Ajmer Vidyut Vitran Nigam Limited (AVVNL)', logo: require('../Assets/refer.png') },

];

const SelectBillScreen = () => {
    const [search, setSearch] = useState('');
    const navigation = useNavigation();
    const filteredBillers = billers.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={()=>navigation.navigate('AllServiceBillScreen')} style={styles.billerItem}>
            <Image source={item.logo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.billerName}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Select Biller</Text>
                <Image
                    source={require('../Assets/refer.png')}
                    style={styles.headerLogo}
                    resizeMode="contain"
                />
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search your biller"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            {/* Biller List */}
            <FlatList
                data={filteredBillers}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

export default SelectBillScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 15,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    headerLogo: {
        width: 80,
        height: 30,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginVertical: 10,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        height: 40,
    },
    billerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    logo: {
        width: 35,
        height: 35,
        marginRight: 15,
    },
    billerName: {
        fontSize: 15,
        color: '#000',
    },
});
