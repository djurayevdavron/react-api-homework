import { useState } from "react";
import Products from "./pages/Products";
import Recipes from "./pages/Recipes";
import Navbar from "./components/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark app" : "app"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Products />

      <Recipes />
    </div>
  );
}

export default App;