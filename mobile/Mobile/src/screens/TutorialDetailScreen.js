import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Navbar from "../components/Navbar";

export default function TutorialDetailScreen({ route, navigation }) {
  const { tutorialId } = route.params;

  const [tutorial, setTutorial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const getTutorialImage = () => {
    switch (tutorial.category) {
        case "UI/UX":
        return "https://images.unsplash.com/photo-1558655146-d09347e92766";
        case "Web Development":
        return "https://images.unsplash.com/photo-1498050108023-c5249f4df085";
        case "Backend":
        return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9";
        default:
        return "https://images.unsplash.com/photo-1501504905252-473c47e087f8";
    }
    };


  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        setIsLoggedIn(!!token);

        const res = await fetch(
          `http://10.113.250.88:5000/api/tutorials/${tutorialId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (res.ok) {
          setTutorial(data);
        } else {
          console.log("API Error:", data);
        }
      } catch (error) {
        console.log("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Navbar navigation={navigation} isLoggedIn={isLoggedIn} />
        <Text style={{ textAlign: "center", marginTop: 30 }}>
          Loading...
        </Text>
      </View>
    );
  }

  if (!tutorial) {
    return (
      <View style={styles.container}>
        <Navbar navigation={navigation} isLoggedIn={isLoggedIn} />
        <Text style={{ textAlign: "center", marginTop: 30 }}>
          Tutorial not found
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} isLoggedIn={isLoggedIn} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER IMAGE */}
        <Image
        source={{ uri: getTutorialImage() }}
        style={styles.headerImage}
        />



        {/* CONTENT */}
        <View style={styles.content}>
          <Text style={styles.title}>{tutorial.title}</Text>

          <Text style={styles.meta}>
            {tutorial.duration} Minutes • {tutorial.level}
          </Text>

          <Text style={styles.category}>
            Category: {tutorial.category}
          </Text>

          <Text style={styles.description}>
            {tutorial.description}
          </Text>
        </View>

       {/* MODULE SECTION */}
        <View style={styles.moduleContainer}>

        <Text style={styles.moduleNumber}>01</Text>

        <Text style={styles.moduleTitle}>
            Introduction to UI/UX Design
        </Text>

        {/* LESSON 01 */}
        <View style={styles.lessonCard}>
            <Text style={styles.lessonTitle}>
            Understanding UI/UX Design Principles
            </Text>

            <Text style={styles.lessonSub}>Lesson 01</Text>

            <View style={styles.durationBox}>
            <Text style={styles.durationText}>45 Minutes</Text>
            </View>
        </View>

        {/* LESSON 02 (ACTIVE CARD) */}
        <View style={styles.lessonCardActive}>
            <Text style={styles.lessonTitle}>
            Importance of User-Centered Design
            </Text>

            <Text style={styles.lessonSub}>Lesson 02</Text>

            <View style={styles.durationBoxActive}>
            <Text style={styles.durationTextActive}>1 Hour</Text>
            </View>
        </View>

        {/* LESSON 03 */}
        <View style={styles.lessonCard}>
            <Text style={styles.lessonTitle}>
            The Role of UI/UX Design in Product Development
            </Text>

            <Text style={styles.lessonSub}>Lesson 03</Text>

            <View style={styles.durationBox}>
            <Text style={styles.durationText}>45 Minutes</Text>
            </View>
        </View>

        </View>


      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerImage: {
    width: "100%",
    height: 220,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  category: {
    fontSize: 14,
    color: "#34C759",
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
  },
moduleContainer: {
  margin: 20,
  backgroundColor: "#fff",
  padding: 20,
  borderRadius: 10,
},

moduleNumber: {
  fontSize: 50,
  fontWeight: "bold",
  textAlign: "right",
  color: "#262626",
},

moduleTitle: {
  fontSize: 18,
  fontWeight: "600",
  marginTop: 10,
  marginBottom: 20,
  color: "#333",
},

lessonCard: {
  borderWidth: 1,
  borderColor: "#F1F1F3",
  borderRadius: 6,
  padding: 18,
  marginBottom: 18,
  backgroundColor: "#fff",
},

lessonCardActive: {
  borderWidth: 1,
  borderColor: "#FFD499",
  borderRadius: 6,
  padding: 18,
  marginBottom: 18,
  backgroundColor: "#fff",
  shadowColor: "#FFF4E5",
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 1,
  shadowRadius: 4,
  elevation: 3,
},

lessonTitle: {
  fontSize: 16,
  fontWeight: "500",
  color: "#333",
  marginBottom: 6,
},

lessonSub: {
  fontSize: 14,
  color: "#585859",
  marginBottom: 15,
},

durationBox: {
  backgroundColor: "#F7F7F8",
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 6,
  alignSelf: "flex-start",
},

durationBoxActive: {
  backgroundColor: "#FFE9CC",
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 6,
  alignSelf: "flex-start",
},

durationText: {
  fontSize: 14,
  color: "#585859",
},

durationTextActive: {
  fontSize: 14,
  color: "#4C4C4C",
},
});
