// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import ScreenNavigator from "./navigation/ScreenNavigator";

export default function App() {
  return (
    <NavigationContainer>
      <ScreenNavigator />
    </NavigationContainer>
  );
}