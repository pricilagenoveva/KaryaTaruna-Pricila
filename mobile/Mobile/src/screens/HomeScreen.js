import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../components/Navbar";
import { useFonts, BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold } from "@expo-google-fonts/be-vietnam-pro";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen({navigation}) {
  const [fontsLoaded] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");
      setIsLoggedIn(!!token); // true kalau ada token
    };

    checkLogin();
  }, []);

  const fetchTutorials = async () => {
    try {
        const token = await AsyncStorage.getItem("token");

        const res = await fetch(
        "http://10.113.250.88:5000/api/tutorials?limit=2",
        {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            },
        }
        );

        const data = await res.json();

        if (!res.ok) {
        console.log("ERROR:", data);
        return;
        }

        setTutorials(data);

    } catch (error) {
        console.error("Fetch error:", error);
    } finally {
        setLoading(false);
    }
    };

    const unsplashImages = [
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
    ];
    const getImageByIndex = (index) => {
      return unsplashImages[index % unsplashImages.length];
    };3

    const [tutorials, setTutorials] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchTutorials();
    }, []);

    

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <Navbar navigation={navigation} isLoggedIn={isLoggedIn} />

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HERO SECTION */}
        <View style={styles.heroBox}>
          <Text style={styles.heroHighlight}>
            <Text style={{ color: "#34C759" }}>Unlock</Text>
            <Text> Your Creative Potential</Text>
          </Text>

          <Text style={styles.heroTitle}>
            with Online Design and Development Courses.
          </Text>

          <Text style={styles.heroSubtitle}>
            Learn from Industry Experts and Enhance Your Skills.
          </Text>

          <View style={styles.heroButtons}>
           <TouchableOpacity 
            style={styles.primaryBtn}
            onPress={() => navigation.navigate("Tutorial")}
            >
            <Text style={styles.primaryText}>Explore Courses</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>View Pricing</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* PARTNER LOGOS */}
        <View style={styles.partnerContainer}>
        <Image
            source={{ uri: "https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Feda714da-b080-47a2-a69f-67d86c6a7574.png" }}
            style={styles.partnerLogo}
            resizeMode="contain"
        />
        <Image
            source={{ uri: "https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fa7a0f4f2-d965-49f9-8fa4-4a82855c9c6d.png" }}
            style={styles.partnerLogo}
            resizeMode="contain"
        />
        <Image
            source={{ uri: "https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F463cb304-6896-401f-91cb-8c9f101a7dc3.png" }}
            style={styles.partnerLogo}
            resizeMode="contain"
        />
        </View>

        {/* VIDEO SECTION */}
        <View style={styles.videoContainer}>
        <Image
            source={{
            uri: "https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2Fbf9787b36bb6966e3a2f0d2ee715a212e840cce4Container.png?alt=media&token=29133914-9db5-4092-86e3-f5271c8f477b"
            }}
            style={styles.videoBackground}
        />

        <View style={styles.overlay} />

        <View style={styles.playButton}>
            <Ionicons name="play" size={28} color="#fff" />
        </View>
        </View>



        {/* BENEFITS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Benefits</Text>
          <Text style={styles.sectionDesc}>
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
            elit id imperdiet et.
          </Text>

          {benefits.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardNumber}>
                {String(index + 1).padStart(2, "0")}
              </Text>

              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>

        {/* OUR COURSES */}
        <View style={styles.sectionHeader}>
            <View>
                <Text style={styles.sectionTitle}>Our Courses</Text>
                <Text style={styles.sectionSubtitle}>
                Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et.
                </Text>
            </View>

            <TouchableOpacity 
            style={styles.viewAllBtn}
            onPress={() => navigation.navigate("Tutorial")}
            >
            <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
        </View>

        {/* COURSE LIST */}

        {loading && (
            <Text style={{ textAlign: "center", marginTop: 20 }}>
                Loading tutorials...
            </Text>
        )}

        {tutorials.map((item, index) => (
            <View key={item._id} style={styles.courseCard}>
                 <Image
                    source={{ uri: getImageByIndex(index) }}
                    style={styles.courseImage}  />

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

const benefits = [
  {
    title: "Flexible Learning Schedule",
    desc: "Fit your coursework around your existing commitments and obligations."
  },
  {
    title: "Expert Instruction",
    desc: "Learn from industry experts who have hands-on experience in design and development."
  },
  {
    title: "Diverse Course Offerings",
    desc: "Explore a wide range of design and development courses covering various topics."
  },
  {
    title: "Updated Curriculum",
    desc: "Access courses with up-to-date content reflecting the latest trends."
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F8"
  },

  heroBox: {
    backgroundColor: "#FCFCFC",
    margin: 16,
    padding: 20,
    borderRadius: 10,
    alignItems: "center"
  },

  heroHighlight: {
    fontSize: 18,
    fontFamily: "BeVietnamPro_600SemiBold",
    marginBottom: 10,
    textAlign: "center"
  },

  heroTitle: {
    fontSize: 22,
    fontFamily: "BeVietnamPro_500Medium",
    textAlign: "center",
    marginBottom: 10,
    color: "#262626"
  },

  heroSubtitle: {
    fontSize: 14,
    fontFamily: "BeVietnamPro_400Regular",
    textAlign: "center",
    color: "#585859",
    marginBottom: 20
  },

  heroButtons: {
    flexDirection: "row",
    gap: 10
  },

  primaryBtn: {
    backgroundColor: "#34C759",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6
  },

  primaryText: {
    color: "#fff",
    fontFamily: "BeVietnamPro_600SemiBold"
  },
  partnerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FCFCFC",
    marginHorizontal: 16,
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F1F1F3"
    },

    partnerLogo: {
    width: 80,
    height: 40
    },

    videoContainer: {
    marginHorizontal: 16,
    marginTop: 20,
    height: 247,
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
    borderWidth: 16,
    borderColor: "#F7F7F8"
    },

    videoBackground: {
    width: "100%",
    height: "100%",
    position: "absolute"
    },

    overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)"
    },

    playButton: {
    position: "absolute",
    alignSelf: "center",
    top: "40%",
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.3)"
    },


  secondaryBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#F1F1F3"
  },

  secondaryText: {
    color: "#262626",
    fontFamily: "BeVietnamPro_500Medium"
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

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 16
  },

  cardNumber: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#262626",
    textAlign: "right"
  },

  cardTitle: {
    fontSize: 18,
    fontFamily: "BeVietnamPro_600SemiBold",
    marginTop: 10,
    marginBottom: 6,
    color: "#333"
  },

  cardDesc: {
    fontSize: 14,
    fontFamily: "BeVietnamPro_400Regular",
    color: "#4C4C4C"
  },
  benefitCardLarge: {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 24,
  marginHorizontal: 16,
  marginTop: 24
},

benefitNumberRight: {
  fontSize: 50,
  fontWeight: "bold",
  textAlign: "right",
  color: "#262626"
},

benefitTitleLarge: {
  fontSize: 20,
  fontWeight: "600",
  marginTop: 20,
  color: "#333"
},

benefitDescLarge: {
  fontSize: 14,
  color: "#4C4C4C",
  marginTop: 8,
  lineHeight: 20
},

arrowBox: {
  position: "absolute",
  right: 20,
  bottom: 20,
  width: 54,
  height: 54,
  borderRadius: 6,
  backgroundColor: "#FCFCFC",
  borderWidth: 1,
  borderColor: "#F1F1F3",
  justifyContent: "center",
  alignItems: "center"
},

sectionHeader: {
  marginHorizontal: 16,
  marginTop: 40,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center"
},

sectionTitle: {
  fontSize: 28,
  fontWeight: "600",
  color: "#262626"
},

sectionSubtitle: {
  fontSize: 14,
  color: "#585859",
  marginTop: 6,
  maxWidth: 240
},

viewAllBtn: {
  paddingHorizontal: 16,
  paddingVertical: 10,
  backgroundColor: "#FCFCFC",
  borderWidth: 1,
  borderColor: "#F1F1F3",
  borderRadius: 6
},

viewAllText: {
  fontSize: 14,
  fontWeight: "500"
},

courseCard: {
  backgroundColor: "#fff",
  borderRadius: 10,
  marginHorizontal: 16,
  marginTop: 20,
  borderWidth: 1,
  borderColor: "#F1F1F3",
  overflow: "hidden"
},

courseImage: {
  width: "100%",
  height: 172
},

courseContent: {
  padding: 16
},

tagRow: {
  flexDirection: "row",
  marginBottom: 8
},

tag: {
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 6,
  borderWidth: 1,
  borderColor: "#F1F1F3",
  marginRight: 8
},

tagText: {
  fontSize: 13,
  color: "#4C4C4C"
},

author: {
  fontSize: 14,
  fontWeight: "500",
  marginBottom: 8
},

courseTitle: {
  fontSize: 18,
  fontWeight: "600",
  marginBottom: 6
},

courseDesc: {
  fontSize: 14,
  color: "#4C4C4C",
  marginBottom: 16
},

getNowBtn: {
  backgroundColor: "#F7F7F8",
  borderWidth: 1,
  borderColor: "#F1F1F3",
  borderRadius: 6,
  paddingVertical: 12,
  alignItems: "center"
},

getNowText: {
  fontWeight: "500"
},
 
});