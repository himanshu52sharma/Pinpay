import React, { useRef, useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
const BLUE = "#223266";
function MPinScreen() {
    const [pin, setPin] = useState(["", "", "", ""]);
    const inputRefs = [useRef(), useRef(), useRef(), useRef()];
    const handleChange = (text, index) => {
        if (text.length > 1) return; // only 1 digit allowed

        const newPin = [...pin];
        newPin[index] = text;
        setPin(newPin);

        // Move to next input if text entered
        if (text && index < 3) {
            inputRefs[index + 1].current.focus();
        }

        // Move back if empty and not first box
        if (!text && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}> Enter Your M PIN</Text>
            <View style={styles.inputContainer}>
                {pin.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={inputRefs[index]}
                        style={styles.inputBox}
                        value={digit}
                        onChangeText={(text) => handleChange(text, index)}
                        keyboardType="number-pad"
                        maxLength={1}
                        returnKeyType="next"
                        textAlign="center"
                        secureTextEntry={true}
                    />
                ))}
            </View>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
      
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
        marginBottom: 20,
        textAlign:"center",
        marginTop:150
    },
    inputContainer: {
        flexDirection: "row",
        justifyContent: "center",
    },
    inputBox: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        marginHorizontal: 8,
        fontSize: 20,
    },
    button: {
        backgroundColor: BLUE,
        paddingVertical: 18,
        alignItems: "center",
        justifyContent: "center",
        position:"absolute",
        bottom:0,
        width:'100%'
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
export default MPinScreen;