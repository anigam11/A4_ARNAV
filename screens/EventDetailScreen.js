import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EventDetailScreen = ({ route, navigation }) => {

  const { event, isFavoriteScreen = false, removeFromFavorites, addToFavorites, favorites } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const alreadyFavorited = favorites?.some((fav) => fav.id === event.id);
    setIsFavorite(alreadyFavorited);
  }, [favorites]);

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(event.id);
      setIsFavorite(false);
      Alert.alert("Removed from favorites");
    } else {
      addToFavorites(event);
      setIsFavorite(true);
      Alert.alert("Added to favorites");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image source={{ uri: event.image }} style={styles.image} />
        <Text style={styles.title}>{event.title}</Text>

        <Text style={styles.label}>Date:</Text>
        <Text style={styles.value}>{event.date}</Text>

        <Text style={styles.label}>Time:</Text>
        <Text style={styles.value}>{event.time}</Text>

        <Text style={styles.label}>Location:</Text>
        <Text style={styles.value}>{event.location}</Text>

        <Text style={styles.label}>Category:</Text>
        <Text style={styles.value}>{event.category}</Text>

        <Text style={styles.label}>Type:</Text>
        <Text style={styles.value}>{event.type}</Text>

        <Text style={styles.label}>Description:</Text>
        <Text style={styles.value}>{event.description}</Text>

        <TouchableOpacity style={styles.button} onPress={toggleFavorite}>
          <Text style={styles.buttonText}>
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </Text>

        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 10,
  },
  image: {
    height: 220,
    width: "100%",
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "black",
  },
  label: {
    fontWeight: "bold",
    marginTop: 5,
    color: "navy",
  },
  value: {
    marginBottom: 5,
    color: "gray",
  },
  button: {
    marginTop: 20,
    backgroundColor: "teal",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default EventDetailScreen;