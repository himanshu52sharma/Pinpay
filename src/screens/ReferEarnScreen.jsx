import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    SafeAreaView,
    Share,
    Clipboard,
    Alert,Linking
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { CommonActions, useNavigation } from "@react-navigation/native";

function ReferEarnScreen() {
    const referralCode = 'KXCYER';
    const navigation = useNavigation();

    const copyToClipboard = () => {
        Clipboard.setString(referralCode);
        Alert.alert('Copied', 'Referral code copied to clipboard');
    };

    const shareReferral = async () => {
        try {
            await Share.share({
                message: `Join AadyaPe with my referral code ${referralCode} and earn rewards!`,
            });
        } catch (error) {
            console.log(error);
        }
    };
    const openWhatsApp = () => {
        const phoneNumber = '+911234567890'; // 👈 Replace with target number (with country code)
        const message = 'Hello! This is a test message from my React Native app.';
        const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

        Linking.canOpenURL(url)
            .then((supported) => {
                if (!supported) {
                    Alert.alert('Error', 'WhatsApp is not installed on this device');
                } else {
                    return Linking.openURL(url);
                }
            })
            .catch((err) => console.error('Error:', err));
    };
    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Refer & Earn</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Body */}
            <View style={styles.content}>
                <Text style={styles.title}>
                    Refer Karo, Earn Karo - PinPay ke Sath
                </Text>

                <Image
                    source={require('../Assets/refer.png')} // <-- replace with your 3D image path
                    style={styles.image}
                    resizeMode="contain"
                />

                <Text style={styles.subtitle}>
                    Share your referral code and get exciting benefits when friends join!
                </Text>

                {/* Referral Code Box */}
                <View style={styles.referralBox}>
                    <TouchableOpacity onPress={openWhatsApp}>
                        <FontAwesome name="whatsapp" size={24} color="#223266" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={copyToClipboard}>
                        <Text style={styles.referralCode}>{referralCode}</Text>
                        <Text style={styles.copyText}>Tap to Copy</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={shareReferral}>
                        <Ionicons name="share-social-outline" size={24} color="#163854" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.earnText}>Earn ₹10 for every referral</Text>

                {/* Button */}
                <TouchableOpacity onPress={() => navigation.navigate('ReferralListScreen')} style={styles.button}>
                    <Text style={styles.buttonText}>Check Referral List</Text>
                </TouchableOpacity>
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
    title: {
        fontSize: 16,
        color: '#223266',
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 10,
    },
    image: {
        width: "90%",
        height: "40%",
        marginVertical: 20,
    },
    subtitle: {
        color: '#333',
        textAlign: 'center',
        fontSize: 14,
        marginHorizontal: 20,
    },
    referralBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '90%',
        backgroundColor: '#F2F6FF',
        borderRadius: 12,
        marginVertical: 25,
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    referralCode: {
        color: '#223266',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    copyText: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
    },
    earnText: {
        fontSize: 14,
        color: '#223266',
        fontWeight: '500',
    },
    button: {
        marginTop: 20,
        backgroundColor: '#223266',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 25,
    },
    buttonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});
export default ReferEarnScreen;

