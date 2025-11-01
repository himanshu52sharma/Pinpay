import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Linking,
  Alert
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const ContactScreen = () => {


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#223266" />
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Contact us</Text>
          <Text style={styles.headerTime}>Timing : 11AM to 07PM</Text>
        </View>

        {/* Illustration */}
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/5205/5205730.png" }}
          style={styles.image}
        />

        {/* Title */}
        <Text style={styles.sectionTitle}>How can i Help You</Text>

        {/* Buttons */}
        <View style={styles.row}>
          <ContactButton icon="call" text="Call Us" />
          <ContactButton icon="whatsapp" text="Whatsapp" type="fa" />
        </View>
        <View style={styles.card1}>

          <ContactButton icon="email" text="Email Us" />
        </View>
        {/* <View style={styles.card1}>

        <ContactButton icon="chat" text="Live Chat with Us" />
        </View> */}

        <View style={styles.card}>
          <ContactButton icon="help-outline" text="Frequently Asked Question's" />
          <ContactButton icon="feedback" text="Feedback" />
          <ContactButton icon="star" text="Rate us on Playstore" />
        </View>

        {/* Footer */}
        <Text style={styles.footer}>PinPay PVT LTD</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// Reusable Button Component
const ContactButton = ({
  icon,
  text,
  type = "material",
}: {
  icon: string;
  text: string;
  type?: "material" | "fa";
}) => {
  const IconComponent = type === "fa" ? FontAwesome : Icon;



  
  const handleNavigation = async (value) => {
  console.log('valueeeeeee', value);

  const phoneNumber = '+917013565413';
  const message = 'Hello! This is a test message from my React Native app.';
  const packageName = 'com.pinpay';
  const playStoreUrl = `market://details?id=${packageName}`;
  const webUrl = `https://play.google.com/store/apps/details?id=${packageName}`;
  const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

  switch (value) {
    case 'Call Us':
      Linking.openURL(`tel:${phoneNumber}`);
      break;

    case 'Whatsapp':
      Linking.canOpenURL(url)
        .then((supported) => {
          if (!supported) {
            Alert.alert('Error', 'WhatsApp is not installed on this device');
          } else {
            return Linking.openURL(url);
          }
        })
        .catch((err) => console.error('Error:', err));
      break;

    case 'Email Us':
    case 'Feedback':
      Linking.openURL('mailto:pinpay.in@gmail.com?subject=Support Request');
      break;

    case 'Rate us on Playstore':
      try {
        await Linking.openURL(playStoreUrl);
      } catch (err) {
        await Linking.openURL(webUrl);
      }
      break;

    default:
      console.warn('Unhandled navigation option:', value);
      break;
  }
};
  return (
    <TouchableOpacity onPress={() => handleNavigation(text)} style={styles.button}>
      <View style={styles.buttonLeft}>
        <IconComponent name={icon} size={22} color="#223266" />
        <Text style={styles.buttonText}>{text}</Text>
      </View>
      <Icon name="chevron-right" size={22} color="#223266" />
    </TouchableOpacity>
  );
};

export default ContactScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5FAFF",
  },
  scrollContainer: {
    // padding: 16,
    alignItems: "center",
  },
  header: {
    width: "100%",
    backgroundColor: "#223266",
    padding: 16,
    // borderRadius: 8,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  headerTime: {
    color: "#fff",
    fontSize: 12,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 12,
    alignSelf: "flex-start",
    marginLeft: 15
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "96%",
  },
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    marginVertical: 2,
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    marginTop: 15
  },
  buttonLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "500",
    color: "#333",
  },
  card: {
    width: "95%",
    backgroundColor: "#ffff",
    borderRadius: 10,
    marginTop: 5,
    paddingVertical: 2,
    // elevation: 2,
  },
  card1: {
    width: "95%",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginTop: 10,
    // paddingVertical: 6,
    // elevation: 2,
  },
  footer: {
    marginTop: 20,
    fontSize: 12,
    color: "gray",
    textAlign: "center",
  },
});
