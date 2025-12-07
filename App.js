import StackNavigator from "./navigation/StackNavigator";
import { MovieProvider } from "./context/MovieContext";

export default function App() {
  return (
    <MovieProvider>
      <StackNavigator />
    </MovieProvider>
  );
}
