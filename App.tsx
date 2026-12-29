import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import ChecklistScreen from "./src/ChecklistScreen";
import { storage } from "./src/storage";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ChecklistScreen storage={storage} />
    </SafeAreaView>
  );
}
