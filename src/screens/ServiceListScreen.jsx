import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFocusEffect, useNavigation } from "@react-navigation/native";
const billOptions = [
    { id: '1', name: 'Electricity', icon: 'lightbulb-outline' },
    { id: '2', name: 'Fastag', icon: 'car' },
    { id: '3', name: 'Lpg', icon: 'gas-cylinder' },
    { id: '4', name: 'Postpaid', icon: 'cellphone' },
    { id: '5', name: 'Education Fee', icon: 'school' },
    { id: '6', name: 'Emi', icon: 'percent-outline' },
    { id: '7', name: 'Credit Card', icon: 'credit-card-outline' },
    { id: '8', name: 'Housing', icon: 'home-outline' },
    { id: '9', name: 'Hospital Bills', icon: 'hospital-building' },
    { id: '10', name: 'Subscription', icon: 'playlist-check' },
    { id: '11', name: 'Club Assoc', icon: 'account-group' },
    { id: '12', name: 'Tax', icon: 'file-document-outline' },
    { id: '13', name: 'Municipality', icon: 'city-variant-outline' },
    { id: '14', name: 'Insurance', icon: 'shield-check-outline' },
    { id: '15', name: 'Google Play', icon: 'google-play' },
    { id: '16', name: 'Water', icon: 'water-outline' },
    { id: '17', name: 'Gas', icon: 'gas-burner' },
    { id: '18', name: 'Cable', icon: 'television' },
    { id: '19', name: 'Broadband', icon: 'wifi' },
    { id: '20', name: 'Landline', icon: 'phone-outline' },
];
function ServiceListScreen() {
    const navigation = useNavigation();
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={()=>navigation.navigate('ServiceFormScreen')} style={styles.card}>
            <Icon name={item.icon} size={28} color="#223266" />
            <Text style={styles.cardText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={()=>navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Book You Services</Text>
            </View>

            <FlatList
                data={billOptions}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={4}
                contentContainerStyle={styles.grid}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    )
}
export default ServiceListScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#223266',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 15,
  },
  grid: {
    padding: 10,
    justifyContent: 'center',
  },
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingVertical: 20,
    elevation: 2,
  },
  cardText: {
    marginTop: 8,
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
});