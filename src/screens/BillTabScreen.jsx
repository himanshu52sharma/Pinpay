
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';

const data = [
    { label: 'Electricity', value: '1' },
    { label: 'Education Fees', value: '2' },
    { label: 'Water', value: '3' },
    { label: 'BSNL', value: '4' },
    { label: 'Credit Card', value: '5' },
    { label: 'Gas', value: '6' },

];
function BillTabScreen() {
    const [selected, setSelected] = useState([]);
    return (
        <View style={styles.container}>
            <MultiSelect
                style={{
                    borderWidth: 1,
                    borderColor: '#ccc',
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    height: 40,
                    marginTop: 20,
                    width: "94%",
                    alignSelf: "center"

                }}
                data={data}
                labelField="label"
                valueField="value"
                placeholder="Select items"
                placeholderStyle={{ color: "grey" }}
                value={selected}
                onChange={item => {
                    setSelected(item);
                }}
                selectedStyle={{
                    borderRadius: 12,
                    backgroundColor: '#e6f7ff',
                    padding: 4,
                    marginLeft: 10,
                    marginTop: 10

                }}
            />
            <View style={styles.noDataContainer}>
                <Image
                    source={require('../Assets/nodata.png')} // your illustration image
                    style={styles.noDataImage}
                    resizeMode="contain"
                />
                <Text style={styles.noDataText}>No Data Found</Text>

            </View>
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
        // flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    noDataImage: {
        width: 250,
        height: 250,
        marginTop:20
    },
    noDataText: {
        marginTop: 15,
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
});
export default BillTabScreen;