import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Navbar from "../components/Navbar";
import { SafeAreaView } from "react-native-safe-area-context";
const unsplashImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
];

export default function TutorialScreen({ navigation }) {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  const getImageByIndex = (index) => {
    return unsplashImages[index % unsplashImages.length];
  };
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLogin();
  }, []);



useEffect(() => {
  const fetchTutorials = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        console.log("Token tidak ditemukan");
        setLoading(false);
        return;
      }

      const response = await fetch("http://10.113.250.88:5000/api/tutorials", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setTutorials(Array.isArray(data) ? data : []);
      } else {
        console.log("API Error:", data);
        setTutorials([]);
      }

    } catch (error) {
      console.log("Fetch error:", error);
      setTutorials([]);
    } finally {
      setLoading(false);
    }
  };

  fetchTutorials();
}, []);


  return (
    <SafeAreaView style={styles.container}>
      
      {/* NAVBAR */}
      <Navbar navigation={navigation} isLoggedIn={isLoggedIn} />

      <ScrollView showsVerticalScrollIndicator={false}>
         <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Courses</Text>
            <Text style={styles.sectionDesc}>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
              elit id imperdiet et.Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
              elit id imperdiet et.
            </Text>
          </View>
        
        {loading && (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Loading tutorials...
          </Text>
        )}

        {Array.isArray(tutorials) &&
        tutorials.map((item, index) => (
          <View key={item._id} style={styles.courseCard}>
            <Image
              source={{ uri: getImageByIndex(index) }}
              style={styles.courseImage}
            />

            <View style={styles.courseContent}>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {item.duration} Minutes
                  </Text>
                </View>

                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {item.level}
                  </Text>
                </View>
              </View>

              <Text style={styles.author}>
                Category: {item.category}
              </Text>

              <Text style={styles.courseTitle}>
                {item.title}
              </Text>

              <Text style={styles.courseDesc}>
                {item.description}
              </Text>

              <TouchableOpacity
                style={styles.getNowBtn}
                onPress={() =>
                  navigation.navigate("TutorialDetail", {
                    tutorialId: item._id,
                  })
                }
              >
                <Text style={styles.getNowText}>
                  View Tutorial
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  navbar: {
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
    backgroundColor: "#fff",
    elevation: 4,
  },
  navTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  section: {
    marginHorizontal: 16,
    marginTop: 20
  },
  sectionTitle: {
    fontSize: 26,
    fontFamily: "BeVietnamPro_600SemiBold",
    marginBottom: 8,
    color: "#262626"
  },
  sectionDesc: {
    fontSize: 14,
    fontFamily: "BeVietnamPro_400Regular",
    marginBottom: 20,
    color: "#585859"
  },
  courseCard: {
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
  courseImage: {
    width: "100%",
    height: 180,
  },
  courseContent: {
    padding: 15,
  },
  tagRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  tag: {
    backgroundColor: "#E9ECEF",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 8,
  },
  tagText: {
    fontSize: 12,
  },
  author: {
    fontSize: 12,
    color: "#6C757D",
    marginBottom: 5,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  courseDesc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 10,
  },
  getNowBtn: {
    backgroundColor: "#34C759",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  getNowText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
