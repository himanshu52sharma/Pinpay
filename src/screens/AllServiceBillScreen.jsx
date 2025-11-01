import React, { useState } from "react";
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    FlatList,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons"; // For back icon
import { useFocusEffect, useNavigation } from "@react-navigation/native";
const AllServiceBillScreen = () => {
    const [consumerNumber, setConsumerNumber] = useState("");
    const [transactions, setTransactions] = useState([]);
    const navigation = useNavigation();
    const handleFetchBill = () => {
        // simulate fetch
        // if (!consumerNumber.trim()) return alert("Please enter Consumer Number");
        // setTransactions([]); // no data found
        navigation.navigate('AllBillPaymentScreen')
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={()=> navigation.goBack()} style={styles.backBtn}>
                    <Icon name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Adani Electricity Mumbai</Text>
                <Text style={styles.logoText}>Bharat{"\n"}Connect</Text>
            </View>

            {/* Input Field */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Consumer Number"
                    placeholderTextColor="#999"
                    value={consumerNumber}
                    onChangeText={setConsumerNumber}
                />
            </View>

            {/* Fetch Button */}
            <TouchableOpacity style={styles.fetchButton} onPress={handleFetchBill}>
                <Text style={styles.fetchButtonText}>Fetch Bill</Text>
            </TouchableOpacity>

            {/* Recent Transactions */}
            <View style={styles.transactionsContainer}>
                <Text style={styles.transactionsTitle}>Recent Transactions</Text>
                {transactions.length === 0 ? (
                    <View style={styles.noTransactionBox}>
                        <Text style={styles.noTransactionText}>No transactions found</Text>
                    </View>
                ) : (
                    <FlatList
                        data={transactions}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.transactionItem}>
                                <Text>{item.title}</Text>
                            </View>
                        )}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
    },
    backBtn: {
        marginRight: 10,
    },
    headerTitle: {
        flex: 1,
        fontSize: 18,
        fontWeight: "600",
        color: "#000",
    },
    logoText: {
        textAlign: "right",
        color: "#E96A0A",
        fontWeight: "700",
    },
    inputContainer: {
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
        marginTop: 20,
    },
    input: {
        padding: 12,
        fontSize: 16,
        color: "#000",
    },
    fetchButton: {
        backgroundColor: "#002C9B",
        borderRadius: 6,
        marginTop: 15,
        paddingVertical: 12,
        alignItems: "center",
    },
    fetchButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    transactionsContainer: {
        marginTop: 25,
    },
    transactionsTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000",
        marginBottom: 8,
    },
    noTransactionBox: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        padding: 12,
        alignItems: "center",
    },
    noTransactionText: {
        color: "#555",
        fontSize: 14,
    },
});

export default AllServiceBillScreen;
