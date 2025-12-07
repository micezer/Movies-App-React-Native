import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import useFetch from "../hooks/useFetch";
import MovieCard from "../components/MovieCard";

export default function Search({ route }) {
  const { initialQuery = "" } = route.params || {};
  const [query, setQuery] = useState(initialQuery);

  const {
    data: movies,
    loading,
    error,
  } = useFetch({
    apiPath: query.trim().length > 2 ? "search/movie" : "",
    queryTerm: query.trim().length > 2 ? query : "",
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {query ? `Results for "${query}"` : "Search Movies"}
        </Text>
      </View>

      <View style={styles.content}>
        <TextInput
          placeholder="Search movie..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />

        {loading && (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#00ff7f" />
          </View>
        )}

        {error && (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
          </View>
        )}

        {/* Renderizar resultados */}
        {!loading && !error && movies && movies.length > 0 && (
          <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <MovieCard movie={item} />}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContainer}
          />
        )}

        {/* Mensajes según estado */}
        {!loading &&
          !error &&
          query.trim().length > 2 &&
          (!movies || movies.length === 0) && (
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>
                No movies found for "{query}"
              </Text>
            </View>
          )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#00ff7f",
    textAlign: "center",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  input: {
    backgroundColor: "#1e1e1e",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    padding: 12,
    color: "#fff",
    fontSize: 16,
    marginBottom: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#ff5555",
    fontSize: 16,
    textAlign: "center",
  },
  emptyText: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
  },
  listContainer: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
});
