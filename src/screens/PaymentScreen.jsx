import React, { useState } from "react";
import { View, Button, ActivityIndicator, Alert } from "react-native";
import { WebView } from "react-native-webview";
import axios from "axios";

// const BACKEND_URL = "http://YOUR_LOCAL_IP:5000"; // e.g., http://192.168.1.10:5000
const BACKEND_URL = "http://srv1020432.hstgr.cloud:5001"; // e.g., http://192.168.1.10:5000

const PaymentScreen = () => {
  const [paymentUrl, setPaymentUrl] = useState('https://pay.paygic.in/840b80fc-f40d-46ec-9fd6-de523d6cef64');
  const [loading, setLoading] = useState(false);

  const startPayment = async () => {
    try {
      setLoading(true);
    //   const res = await axios.post(`${BACKEND_URL}/api/payment/upiintent/create-order`, {
      const res = await axios.post(`${BACKEND_URL}/api/payment/upiintent/create-order`, {
        amount: 100.0,
        customer: {
          firstName: "John",
          lastName: "Doe",
          phone: "9999999999",
          email: "john@example.com"
        }
      });

      if (res.data.success) {
        setPaymentUrl(res.data.paymentUrl);
      } else {
        Alert.alert("Error", "Failed to create order");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleWebViewNavigation = (navState) => {
    const { url } = navState;
    console.log("Navigated to:", url);

    if (url.includes("success")) {
      Alert.alert("Payment Success", "Transaction completed!");
      setPaymentUrl(null);
    } else if (url.includes("failure")) {
      Alert.alert("Payment Failed", "Transaction unsuccessful!");
      setPaymentUrl(null);
    }
  };

  if (paymentUrl) {
    return (
      <View style={{ flex: 1 }}>
        <WebView
          source={{ uri: paymentUrl }}
          onNavigationStateChange={handleWebViewNavigation}
          startInLoadingState
          renderLoading={() => <ActivityIndicator style={{ marginTop: 20 }} />}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Pay ₹100" onPress={startPayment} />
      )}
    </View>
  );
};

export default PaymentScreen;
