import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    SafeAreaView,

} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { CommonActions, useNavigation } from "@react-navigation/native";
function ReferralListScreen() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Refer & Earn</Text>
                <View style={{ width: 24 }} />
            </View>
            <View style={styles.content}>
                <Image
                    source={require('../Assets/nodata.png')} // <-- replace with your 
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#163854',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#223266',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
    content: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        paddingHorizontal: 20,
        paddingTop: 30,
    },
     image: {
    width: "90%",
    height: "40%",
    marginVertical: 20,
  },
})
export default ReferralListScreen;