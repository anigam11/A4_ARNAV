import React, { useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import EventsListScreen from "../screens/EventsListScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import FavoriteEventScreen from "../screens/FavoriteEventScreen";

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

const EventsStack = ({ favorites, addToFavorites, removeFromFavorites }) => {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="EventsList"
        options={{ title: "All Events" }}
      >
        {(props) => (
          <EventsListScreen
            {...props}

            favorites={favorites}
            addToFavorites={addToFavorites}
            removeFromFavorites={removeFromFavorites}
          />
        )}

      </Stack.Screen>

      <Stack.Screen
        name="EventDetail"
        options={{ title: "Event Details" }}
      >
        {(props) => (
          <EventDetailScreen
            {...props}

            favorites={favorites}
            addToFavorites={addToFavorites}
            removeFromFavorites={removeFromFavorites}
          />
        )}

      </Stack.Screen>
    </Stack.Navigator>
  );
};

const ScreenNavigator = () => {
  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (event) => {
    const exists = favorites.find((e) => e.id === event.id);
    if (!exists) {
      setFavorites([...favorites, event]);
    }
  };

  const removeFromFavorites = (eventId) => {
    setFavorites(favorites.filter((event) => event.id !== eventId));
  };

  const clearAllFavorites = () => {
    setFavorites([]);
  };

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
        
      <Tab.Screen name="Events">
        {() => (
          <EventsStack
            favorites={favorites}
            addToFavorites={addToFavorites}
            removeFromFavorites={removeFromFavorites}
          />
        )}

      </Tab.Screen>

      <Tab.Screen name="Favorites">

        {(props) => (
          <FavoriteEventScreen
            {...props}
            favorites={favorites}
            addToFavorites={addToFavorites}  
            removeFromFavorites={removeFromFavorites}
            clearAllFavorites={clearAllFavorites}
          />
        )}

      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default ScreenNavigator;