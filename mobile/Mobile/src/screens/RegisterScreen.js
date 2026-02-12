import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Navbar from "../components/Navbar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts, BeVietnamPro_400Regular, BeVietnamPro_500Medium } from '@expo-google-fonts/be-vietnam-pro';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({navigation}) {
  const [secure, setSecure] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const handleRegister = async () => {
    try {
        const res = await fetch("http://10.113.250.88:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();

        if (res.status === 201) {
        Alert.alert(
            "User registered successfully",
            data.message,
            [
            {
                text: "OK",
                onPress: () => navigation.replace("Login"),
            },
            ]
        );
        }

    } catch (error) {
        console.error(error);
        Alert.alert("Error", "Something went wrong");
    }
    };



  let [fontsLoaded] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium
  });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stickyNavbar}>
        <Navbar />
      </View>

      <ScrollView contentContainerStyle={{ paddingTop: 30, paddingHorizontal: 5 }}>
        <View style={styles.card}>
          <Text style={styles.title}>Sign Up</Text>
          <Text style={styles.subtitle}>Create an account to unlock exclusive features.</Text>

          {/* Full Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              placeholder="Enter your Name"
              value= {name}
              onChangeText={setName}
              placeholderTextColor="#646467"
              style={styles.input}
            />
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="Enter your Email"
              value={email} 
              onChangeText={setEmail}
              placeholderTextColor="#646467"
              style={styles.input}
            />
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password update</Text>
                <View style={styles.passwordWrapper}>
                    <TextInput
                    placeholder="Enter your Password"
                    underlineColorAndroid="transparent"
                    placeholderTextColor="#646467"
                    style={styles.passwordInput} // borderWidth=0, flex 1
                    secureTextEntry={secure}
                    value={password} 
                    onChangeText={setPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    />
                    <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <Ionicons
                        name={secure ? "eye-off-outline" : "eye-outline"}
                        size={20}
                        color="#6B7280"
                    />
                    </TouchableOpacity>
                </View>
            </View>


          {/* Terms Agreement */}
           <TouchableOpacity style={styles.termsRow} onPress={() => setRemember(!remember)}>
                <View style={[styles.checkbox, { backgroundColor: remember ? "#34C759" : "#fff" }]}>
                        {remember && (
                          <Text style={{ color: "#fff", fontSize: 14, textAlign: "center" }}>✓</Text>
                        )}
                </View>
                <Text style={styles.termsText}>
                    I agree with <Text style={styles.linkText}>Terms of Use</Text> and <Text style={styles.linkText}>Privacy Policy</Text>
                </Text>
            </TouchableOpacity>

          {/* Sign Up Button */}
          <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
            <Text style={styles.loginText}>Sign Up</Text>
          </TouchableOpacity>

          {/* OR Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.or}>OR</Text>
            <View style={styles.line} />
          </View>

          {/* Sign up with Google */}
          <View style={styles.googleLogin}>
            <Image
              source={{ uri: 'https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Ff6384a70-5d7d-4845-bab7-2ffecd53c42e.png' }}
              style={styles.googleIcon}
            />
            <Text style={styles.googleText}>Sign up with Google</Text>
          </View>

          {/* Already have account */}
          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.signUpLink}>Login</Text>
            </TouchableOpacity>
            {/* <Text style={styles.signUpLink}>Login</Text> */}
          </View>
        </View>

        {/* Students Testimonials (optional, sama seperti LoginScreen) */}
        <View style={styles.testimonialsSection}>
          <Text style={styles.testimonialsTitle}>Students Testimonials</Text>
          <Text style={styles.testimonialsSubtitle}>
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
            elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum
            eget habitasse in velit fringilla feugiat senectus in.
          </Text>

          <View style={styles.testimonialCard}>
            <Text style={styles.testimonialText}>
              The web design course provided a solid foundation for me. The
              instructors were knowledgeable and supportive, and the interactive
              learning environment was engaging. I highly recommend it!
            </Text>
            <Image
              source={{
                uri: "https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F9b93cb10-f823-43d9-bf49-3960641f489f.png"
              }}
              style={styles.divider}
            />
            <View style={styles.authorRow}>
              <Image
                source={{
                  uri: "https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2F060d532c38205534120462d09c4e8e3cba3e1c06Image.png?alt=media&token=f411fa55-e53a-417c-80f7-7c02dfb8dea4"
                }}
                style={styles.authorImage}
              />
              <Text style={styles.authorName}>Sarah L</Text>
              <TouchableOpacity style={styles.readStoryButton}>
                <Text style={styles.readStoryText}>Read Full Story</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, marginTop: 20, marginBottom: 50, backgroundColor: "#F3F4F6" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 24, margin: 16 },
  stickyNavbar: { position: "absolute", top: 20, left: 0, right: 0, zIndex: 100, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "600", textAlign: "center", marginBottom: 8, color: "#262626", fontFamily: 'BeVietnamPro_500Medium' },
  subtitle: { fontSize: 14, textAlign: "center", color: "#4C4C4C", marginBottom: 24, fontFamily: 'BeVietnamPro_400Regular' },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, marginBottom: 6, color: "#262626", fontWeight: "500", fontFamily: 'BeVietnamPro_500Medium' },
  input: { height: 52, borderWidth: 1, borderColor: "#F1F1F3", borderRadius: 8, paddingHorizontal: 16, backgroundColor: "#FCFCFC" },
  passwordWrapper: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 10, paddingHorizontal: 16, backgroundColor: "#F9FAFB", height: 52 },
  passwordInput: { flex: 1, borderWidth: 0, paddingHorizontal: 0 },
  termsRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  rememberRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  checkbox: { width: 18, height: 18, borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 4, marginRight: 8, justifyContent: "center", alignItems: "center" },
  rememberText: { fontSize: 14, color: "#374151" },  termsText: { fontSize: 14, color: "#646467", flex: 1 },
  linkText: { textDecorationLine: "underline" },
  loginButton: { backgroundColor: "#34C759", height: 49, borderRadius: 6, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  loginText: { color: "#fff", fontWeight: "500", fontSize: 14, fontFamily: 'BeVietnamPro_500Medium' },
  dividerRow: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  line: { flex: 1, height: 1, backgroundColor: "#E5E7EB" },
  or: { marginHorizontal: 10, color: "#97979A", fontSize: 14 },
  googleLogin: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#F7F7F8", borderRadius: 6, height: 56, borderWidth: 1, borderColor: "#F1F1F3", marginBottom: 16 },
  googleIcon: { width: 24, height: 24, marginLeft: 16, marginRight: 12 },
  googleText: { fontSize: 14, color: "#262626", fontFamily: 'BeVietnamPro_500Medium' },
  signUpRow: { flexDirection: "row", justifyContent: "center", marginBottom: 20 },
  signUpText: { fontSize: 14, color: "#262626", fontFamily: 'BeVietnamPro_400Regular' },
  signUpLink: { fontSize: 14, color: "#262626", fontFamily: 'BeVietnamPro_500Medium', textDecorationLine: "underline" },
  testimonialsSection: { marginHorizontal: 16, marginTop: 24 },
  testimonialsTitle: { fontSize: 28, fontWeight: "500", color: "#262626", marginBottom: 8 },
  testimonialsSubtitle: { fontSize: 14, color: "#585859", marginBottom: 16 },
  testimonialCard: { backgroundColor: "#FFF", borderRadius: 10, borderWidth: 1, borderColor: "#F1F1F3", padding: 16 },
  testimonialText: { fontSize: 14, color: "#4C4C4C", marginBottom: 16 },
  divider: { width: "100%", height: 1, backgroundColor: "#E5E7EB", marginBottom: 16 },
  authorRow: { flexDirection: "row", alignItems: "center" },
  authorImage: { width: 50, height: 50, borderRadius: 6, marginRight: 16 },
  authorName: { fontSize: 16, fontWeight: "600", color: "#333333", flex: 1 },
  readStoryButton: { backgroundColor: "#F7F7F8", borderWidth: 1, borderColor: "#F1F1F3", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 12 },
  readStoryText: { fontSize: 14, color: "#262626", fontWeight: "500" }
});
