import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert,
  } from "react-native";

  import { SafeAreaView } from "react-native-safe-area-context";
  
  const FavoriteEventsScreen = ({
    navigation,
    favorites,
    addToFavorites,
    removeFromFavorites,
    clearAllFavorites,
  }) => {
    const confirmClearAll = () => {
      Alert.alert(
        "Clear All Favorites",
        "All the events will be removed from your favorites",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Clear All", style: "destructive", onPress: clearAllFavorites },
        ]
      );
    };
  
    const renderItem = ({ item }) => (
      <TouchableOpacity
        style={styles.item}
        onPress={() =>
          navigation.navigate("EventDetail", {
            event: item,
            isFavoriteScreen: true,
            favorites,
            removeFromFavorites,
            addToFavorites,
          })
        }
      >
        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.sub}>
          {item.date} • {item.location}
        </Text>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFromFavorites(item.id)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>

        </TouchableOpacity>
      </TouchableOpacity>
    );
  
    return (
      <SafeAreaView style={styles.container}>
        {favorites.length === 0 ? (
          <Text style={styles.emptyText}>You haven't added any favorite events yet.</Text>
        ) : 
        (
          <>
            <FlatList
              data={favorites}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
            <TouchableOpacity style={styles.clearButton} onPress={confirmClearAll}>

              <Text style={styles.clearButtonText}> Delete All Favorites</Text>
            </TouchableOpacity>
          </>
        )}
      </SafeAreaView>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      padding: 12,
    },
    item: {
      backgroundColor: "#f1f2f6",
      padding: 14,
      borderRadius: 8,
      marginBottom: 10,
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: "#2f3542",
    },
    sub: {
      fontSize: 14,
      color: "#57606f",
      marginVertical: 4,
    },
    removeButton: {
      alignSelf: "flex-start",
      backgroundColor: "#ff6b81",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 5,
      marginTop: 6,
    },
    removeButtonText: {
      color: "white",
      fontWeight: "bold",
    },
    clearButton: {
      marginTop: 10,
      backgroundColor: "#ff4757",
      padding: 14,
      borderRadius: 8,
      alignItems: "center",
    },
    clearButtonText: {
      color: "white",
      fontWeight: "bold",
      fontSize: 16,
    },
    emptyText: {
      fontSize: 18,
      color: "#57606f",
      alignSelf: "center",
      marginTop: 40,
    },
  });
  
  export default FavoriteEventsScreen;