import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

import { collection, getDocs } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";

const EventsListScreen = ({ navigation, addToFavorites, removeFromFavorites, favorites }) => {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      const collectionRef = collection(FirebaseDB, "EventList");

      const docsSnapshot = await getDocs(collectionRef);

      const eventList = docsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("Events fetched:", eventList); 
      setEvents(eventList);

    } catch (error) {
      console.log("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const renderItem = ({ item }) => {
    const hasValidImage = item.image && item.image.startsWith("http");
  
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("EventDetail", {
            event: item,
            addToFavorites,
            removeFromFavorites,
            favorites,
          })
        }
      >
        {hasValidImage ? (
          <Image source={{ uri: item.image }} style={styles.image} />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackText}>No Image</Text>
          </View>
        )}
        
        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>
            {item.date} | {item.time}
          </Text>

          
          <Text style={styles.location}>{item.location}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 10,
  },
  card: {
    flexDirection: "row",
    marginVertical: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: 100,
    height: 100,
  },
  imageFallback: {
    width: 100,
    height: 100,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    color: "#666",
    fontSize: 12,
  },
  info: {
    padding: 10,
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
  },
  location: {
    fontSize: 14,
    color: "teal",
  },
});

export default EventsListScreen;