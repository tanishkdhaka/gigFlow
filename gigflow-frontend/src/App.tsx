// App.tsx
import { useAuth } from "./context/useAuth";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // or null / spinner
  }

  return <AppRoutes />;
}

export default App;
