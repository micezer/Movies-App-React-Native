import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MovieList from "../screens/MovieList";
import MovieDetails from "../screens/MovieDetails";
import Search from "../screens/Search";
import Favorites from "../screens/Favorites";
import { TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons"; // Opcional: para iconos

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#121212",
          },
          headerTintColor: "#00ff7f",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        {/* Pantalla Home - Películas Populares */}
        <Stack.Screen
          name="Home"
          options={({ navigation }) => ({
            title: "Movies React",
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate("Search")}
                style={{ marginRight: 15 }}
              >
                <Text style={{ color: "#00ff7f", fontSize: 16 }}>🔍</Text>
              </TouchableOpacity>
            ),
            headerLeft: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate("Favorites")}
                style={{ marginLeft: 15 }}
              >
                <Text style={{ color: "#00ff7f", fontSize: 16 }}>❤️</Text>
              </TouchableOpacity>
            ),
          })}
        >
          {() => <MovieList title="Popular Movies" apiPath="movie/popular" />}
        </Stack.Screen>

        {/* Pantalla de Detalles */}
        <Stack.Screen
          name="MovieDetails"
          component={MovieDetails}
          options={{ title: "Details" }}
        />

        {/* Pantalla de Búsqueda */}
        <Stack.Screen
          name="Search"
          component={Search}
          options={{ title: "Search for Movies" }}
        />

        {/* Pantalla de Favoritos */}
        <Stack.Screen
          name="Favorites"
          component={Favorites}
          options={{ title: "Favorite Movies" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
