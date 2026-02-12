import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRoute } from "@react-navigation/native";

export default function Navbar({ navigation, isLoggedIn }) {
  const route = useRoute();
  const currentRoute = route.name;

  const isActive = (screenName) => currentRoute === screenName;

  return (
    <View style={styles.container}>
      
      {/* LEFT - ICON */}
      <View style={styles.leftSection}>
          <View style={styles.iconWrapper}>
            <Image
              source={{
                uri: "https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fe7f143d0-6ae8-406a-9499-78ee6d3720ce.png",
              }}
              style={styles.iconImage}
            />
          </View>
        </View>

      {/* RIGHT - MENU */}
      <View style={styles.rightSection}>
        {isLoggedIn ? (
          <>
            <TouchableOpacity
              onPress={() => navigation.navigate("Home")}
              style={styles.menuItem}
            >
              <Text
                style={[
                  styles.menuText,
                  isActive("Home") && styles.activeText,
                ]}
              >
                Home
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate("Tutorial")}
              style={styles.menuItem}
            >
              <Text
                style={[
                  styles.menuText,
                  isActive("Tutorial") && styles.activeText,
                ]}
              >
                Courses
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={styles.loginText}>Silakan Login</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#F1F1F3",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // 🔥 INI WAJIB
    paddingHorizontal: 16, // jarak dari layar
  },

  leftSection: {
    justifyContent: "flex-start",
  },

  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  iconWrapper: {
    width: 40,
    height: 40,
    backgroundColor: "#34C759",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  iconImage: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  menuText: {
    marginLeft: 24,
    fontSize: 14,
    color: "#262626",
  },

  loginText: {
    fontSize: 14,
    color: "#999",
  },
    activeText: {
    color: "#34C759",
    textDecorationLine: "underline",
  },
});

