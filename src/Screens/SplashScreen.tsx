import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Movie Friends</Text>
      <ActivityIndicator size="large" color="#38bdf8" style={styles.spinner} />
      <Text style={styles.subtitle}>Checking session...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: 0.5,
  },
  spinner: {
    marginTop: 20,
  },
  subtitle: {
    marginTop: 12,
    fontSize: 14,
    color: "#94a3b8",
  },
});
