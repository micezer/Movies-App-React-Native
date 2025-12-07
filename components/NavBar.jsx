import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  ScrollView,
} from "react-native";

const Navbar = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigation.navigate("Search", { initialQuery: searchQuery });
      setSearchQuery("");
      setIsMenuVisible(false);
    }
  };

  const handleSubmitSearch = (e) => {
    if (e.nativeEvent.key === "Enter" || e.type === "submit") {
      e.preventDefault();
      handleSearch();
    }
  };

  const navigateTo = (screen) => {
    navigation.navigate(screen);
    setIsMenuVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navbar}>
        {/* Logo/Título */}
        <TouchableOpacity onPress={() => navigateTo("Home")}>
          <Text style={styles.brand}>🎬 Movies React</Text>
        </TouchableOpacity>

        {/* Botón menú hamburguesa (mobile) */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setIsMenuVisible(!isMenuVisible)}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        {/* Elementos de navegación (desktop) */}
        <View style={styles.navLinks}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigateTo("Home")}
          >
            <Text style={styles.navLink}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate("Popular")}
          >
            <Text style={styles.navLink}>Popular</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigateTo("Favorites")}
          >
            <Text style={styles.navLink}>Favorites</Text>
          </TouchableOpacity>
        </View>

        {/* Buscador */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSubmitSearch}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Menú modal para mobile */}
      <Modal
        visible={isMenuVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsMenuVisible(false)}
        >
          <View style={styles.modalContent}>
            <ScrollView>
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => navigateTo("Home")}
              >
                <Text style={styles.modalText}>🏠 Home</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => navigation.navigate("Popular")}
              >
                <Text style={styles.modalText}>🔥 Popular</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => navigateTo("Favorites")}
              >
                <Text style={styles.modalText}>❤️ Favorites</Text>
              </TouchableOpacity>

              <View style={styles.modalSearchContainer}>
                <TextInput
                  style={styles.modalSearchInput}
                  placeholder="Search..."
                  placeholderTextColor="#666"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onSubmitEditing={handleSubmitSearch}
                />
                <TouchableOpacity onPress={handleSearch}>
                  <Text style={styles.modalSearchIcon}>🔍</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#00ff7f",
  },
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#00ff7f",
  },
  brand: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  menuButton: {
    display: "none",
  },
  menuIcon: {
    fontSize: 24,
    color: "#000",
  },
  navLinks: {
    flexDirection: "row",
    flex: 1,
    marginLeft: 30,
  },
  navItem: {
    marginHorizontal: 15,
  },
  navLink: {
    fontSize: 16,
    color: "#000",
    fontWeight: "500",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    width: 200,
    fontSize: 14,
  },
  searchButton: {
    marginLeft: 10,
    padding: 8,
  },
  searchIcon: {
    fontSize: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    marginTop: 50,
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 20,
    maxHeight: 300,
  },
  modalItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalText: {
    fontSize: 18,
    color: "#000",
  },
  modalSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  modalSearchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  modalSearchIcon: {
    fontSize: 20,
    marginLeft: 10,
  },
});

import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");

if (width < 768) {
  styles.navLinks.display = "none";
  styles.searchContainer.display = "none";
  styles.menuButton.display = "flex";
}

export default Navbar;
