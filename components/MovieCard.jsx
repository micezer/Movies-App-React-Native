import React from "react";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";
import { useFavorites } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const navigation = useNavigation();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { poster_path, id, title, overview, vote_average, vote_count } = movie;

  const image = poster_path
    ? { uri: `https://image.tmdb.org/t/p/w500${poster_path}` }
    : null;

  const handleReadMore = () => {
    navigation.navigate("MovieDetails", { id });
  };

  const handleFavoritePress = () => {
    toggleFavorite(movie);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleReadMore}>
      {/* Imagen del poster */}
      <View style={styles.imageContainer}>
        {image ? (
          <Image source={image} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}

        {/* Botón de favoritos */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoritePress}
        >
          <Text style={styles.heartIcon}>{isFavorite(id) ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
      </View>

      {/* Información de la película */}
      <View style={styles.cardBody}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <Text style={styles.overview} numberOfLines={3}>
          {overview}
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.readMoreButton}
            onPress={handleReadMore}
          >
            <Text style={styles.readMoreText}>Read More</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>
            ★ {vote_average?.toFixed(1)} | {vote_count} reviews
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#212529",
    borderRadius: 10,
    overflow: "hidden",
    marginHorizontal: 8,
    marginBottom: 16,
    width: 170,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  imageContainer: {
    position: "relative",
    height: 255,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#888",
    fontSize: 14,
  },
  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  heartIcon: {
    fontSize: 20,
  },
  cardBody: {
    padding: 12,
  },
  title: {
    color: "#00ff7f",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  overview: {
    color: "#fff",
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
    opacity: 0.8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  readMoreButton: {
    borderWidth: 1,
    borderColor: "#00ff7f",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  readMoreText: {
    color: "#00ff7f",
    fontSize: 12,
    fontWeight: "500",
  },
  favoriteActionButton: {
    borderWidth: 1,
    borderColor: "#00ff7f",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "transparent",
  },
  favoriteActionButtonActive: {
    backgroundColor: "rgba(0, 255, 127, 0.1)",
  },
  favoriteActionText: {
    color: "#00ff7f",
    fontSize: 12,
    fontWeight: "500",
  },
  ratingContainer: {
    marginTop: 8,
  },
  ratingText: {
    color: "#fff",
    fontSize: 12,
    opacity: 0.8,
  },
});

export default MovieCard;
