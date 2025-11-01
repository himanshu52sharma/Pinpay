import React, { useState } from "react";
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet,
    ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
const AllBillPaymentScreen = () => {
    const [amount, setAmount] = useState("1644.0");
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={()=> navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Aavantika Gas Ltd</Text>
                    {/* <Image
                        source={{
                            uri: "https://bharatconnect.in/assets/logo.png", // Replace with correct logo URL if available
                        }}
                        style={styles.logo}
                    /> */}
                </View>

                {/* User Info */}
                <View style={styles.userCard}>
                    <View style={styles.avatar}>
                        <Icon name="person" size={36} color="#fff" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.userName}>Mr. Shambhu Dayal Sharma</Text>
                        <Text style={styles.userNumber}>Number: PD03GWB4548</Text>
                    </View>
                </View>

                {/* Bill Details */}
                <View style={styles.billCard}>
                    <Text style={styles.sectionTitle}>Bill Details</Text>
                    <View style={styles.row}>
                        <Text style={styles.label}>Bill Date</Text>
                        <Text style={styles.value}>28 Oct 2025</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Bill Amount</Text>
                        <Text style={styles.value}>₹ 1644.0</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Due Date</Text>
                        <Text style={[styles.value, { color: "red" }]}>2025-11-04</Text>
                    </View>
                </View>

                {/* Amount Input */}
                <View style={styles.amountBox}>
                    <Text style={styles.rupee}>₹</Text>
                    <TextInput
                        style={styles.amountInput}
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                    />
                </View>

                {/* Quick Buttons */}
                <View style={styles.quickButtons}>
                    {["100", "200", "500", "1000"].map((v) => (
                        <TouchableOpacity
                            key={v}
                            style={styles.amountButton}
                            onPress={() => setAmount(v)}
                        >
                            <Text style={styles.amountButtonText}>₹{v}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Wallet Balance */}
                <View style={styles.walletRow}>
                    <Text style={styles.walletLabel}>Wallet Balance</Text>
                    <Text style={styles.walletValue}>₹0</Text>
                </View>

                {/* Info Message */}
                <View style={styles.warningBox}>
                    <Icon name="alert-circle-outline" size={18} color="#e67e22" />
                    <Text style={styles.warningText}>
                        The service provider may occasionally take up to 72 hours to process
                        your bill
                    </Text>
                </View>

                {/* Slide Button */}
                <TouchableOpacity style={styles.slideButton}>
                    <Text style={styles.slideText}>Slide to Pay</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AllBillPaymentScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#000",
    },
    logo: {
        width: 60,
        height: 30,
        resizeMode: "contain",
    },
    userCard: {
        flexDirection: "row",
        backgroundColor: "#f9f9f9",
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 20,
    },
    avatar: {
        backgroundColor: "#3b5998",
        borderRadius: 25,
        width: 50,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    userName: {
        fontSize: 16,
        fontWeight: "600",
    },
    userNumber: {
        color: "#777",
        fontSize: 13,
    },
    billCard: {
        backgroundColor: "#fff",
        padding: 16,
        marginTop: 20,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#eee",
    },
    sectionTitle: {
        fontWeight: "bold",
        marginBottom: 8,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 4,
    },
    label: {
        color: "#555",
    },
    value: {
        fontWeight: "500",
    },
    amountBox: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        marginTop: 20,
    },
    rupee: {
        fontSize: 20,
        color: "#000",
    },
    amountInput: {
        flex: 1,
        fontSize: 18,
        marginLeft: 8,
    },
    quickButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16,
    },
    amountButton: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    amountButtonText: {
        color: "#000",
        fontWeight: "500",
    },
    walletRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },
    walletLabel: {
        color: "#555",
    },
    walletValue: {
        fontWeight: "600",
    },
    warningBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fef6e4",
        padding: 10,
        borderRadius: 8,
        marginTop: 20,
    },
    warningText: {
        color: "#c47f17",
        marginLeft: 6,
        flex: 1,
    },
    slideButton: {
        backgroundColor: "#e6e9f5",
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: "center",
        marginTop: 30,
    },
    slideText: {
        color: "#000",
        fontWeight: "600",
    },
});
