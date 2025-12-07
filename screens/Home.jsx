import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import MovieList from "./MovieList";

const Home = () => {
  return (
    <SafeAreaView style={styles.container}>
      <MovieList title="Películas Populares" apiPath="movie/popular" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
});

export default Home;
