import { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";
import { convertMovieMinuties } from "../utils/utils";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";

const MovieDetails = () => {
  const route = useRoute();
  const { id } = route.params;

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const key = "d60d220166b72adbeb5529087f614ffb";

  useEffect(() => {
    async function fetchMovies() {
      try {
        const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`;
        const response = await fetch(url);
        const jsonData = await response.json();
        setMovie(jsonData);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchMovies();
    }
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00ff7f" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  const image = movie.poster_path
    ? { uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>{movie.title}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.imageContainer}>
            {image ? (
              <Image source={image} style={styles.image} resizeMode="cover" />
            ) : (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>No Image Available</Text>
              </View>
            )}
          </View>

          <View style={styles.detailsContainer}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <Text style={styles.overview}>{movie.overview}</Text>

            {movie.genres && movie.genres.length > 0 && (
              <View style={styles.genresContainer}>
                {movie.genres.map((genre) => (
                  <View key={genre.id} style={styles.genreBadge}>
                    <Text style={styles.genreText}>{genre.name}</Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>
                ★ {movie.vote_average?.toFixed(1)} | 👥 {movie.vote_count}{" "}
                Reviews
              </Text>
            </View>

            <View style={styles.infoTable}>
              {[
                ["Runtime", convertMovieMinuties(movie.runtime) || "N/A"],
                [
                  "Budget",
                  movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A",
                ],
                [
                  "Revenue",
                  movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A",
                ],
                ["Release Date", movie.release_date || "N/A"],
              ].map(([label, value], i) => (
                <View key={i} style={styles.tableRow}>
                  <View style={styles.tableHeader}>
                    <Text style={styles.tableHeaderText}>{label}</Text>
                  </View>
                  <View style={styles.tableCell}>
                    <Text style={styles.tableCellText}>{value}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
  errorText: {
    color: "#ff5555",
    fontSize: 18,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#00ff7f",
  },
  content: {
    padding: 16,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 450,
    borderRadius: 10,
  },
  placeholder: {
    width: 300,
    height: 450,
    backgroundColor: "#333",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#888",
    fontSize: 16,
  },
  detailsContainer: {
    width: "100%",
  },
  movieTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#00ff7f",
    marginBottom: 15,
  },
  overview: {
    fontSize: 16,
    color: "#fff",
    lineHeight: 24,
    marginBottom: 20,
  },
  genresContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
    gap: 8,
  },
  genreBadge: {
    backgroundColor: "#00ff7f",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  genreText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 14,
  },
  ratingContainer: {
    marginBottom: 20,
  },
  ratingText: {
    fontSize: 18,
    color: "#fff",
  },
  infoTable: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  tableHeader: {
    flex: 1,
    backgroundColor: "#212529",
    padding: 12,
  },
  tableHeaderText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  tableCell: {
    flex: 2,
    backgroundColor: "#212529",
    padding: 12,
  },
  tableCellText: {
    color: "#fff",
    fontSize: 14,
  },
});

export default MovieDetails;
