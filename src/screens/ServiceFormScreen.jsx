import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Platform
} from 'react-native';
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";

function ServiceFormScreen (){
      const navigation = useNavigation();
        const [name, setName] = useState('');
        const [address, setAddress] = useState('');
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <View style={{ flexDirection: "row" }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={25} color="#0b0a0aff" style={{ top: 4 }} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Book Your Service </Text>
                </View>


                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter full name"
                    value={name}
                    onChangeText={setName}
                />
                     <Text style={styles.label}>Mobile</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter Mobile Number"
                    value={name}
                    onChangeText={setName}
                />
                     <Text style={styles.label}>City</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter City Name"
                    value={name}
                    onChangeText={setName}
                />
                     <Text style={styles.label}>Pin Code</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter PinCode"
                    value={name}
                    onChangeText={setName}
                />


                <Text style={styles.label}>Address</Text>
                <TextInput
                    style={[styles.input, { height: 80 }]}
                    placeholder="Enter address"
                    value={address}
                    multiline
                    onChangeText={setAddress}
                />
                <TouchableOpacity style={styles.button} >
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>

             
            </View>
        </SafeAreaView>
    )
}
export default ServiceFormScreen;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    card: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        width: '100%',
        // maxWidth: 400,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        // elevation: 4,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#111',
        marginBottom: 6,
        left:25
    },
    subtitle: {
        fontSize: 15,
        color: '#666',
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#222',
        marginBottom: 8,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: Platform.OS === 'ios' ? 12 : 8,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    pickerWrapper: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#223266',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '600',
    },
    successBox: {
        backgroundColor: '#22c55e',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    successText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
});