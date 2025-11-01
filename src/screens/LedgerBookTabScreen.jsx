
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
function LedgerBookTabScreen(){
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
export default LedgerBookTabScreen;