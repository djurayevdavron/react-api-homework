import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import "../styles/recipes.css";

function Recipes() {
  const [meals, setMeals] = useState([]);
  useEffect(() => {
    fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
    )
      .then((res) => res.json())
      .then((data) => setMeals(data.meals));
  }, []);
  return (
    <div className="recipes-section">
      <h2 className="section-title">Task 2: Food Recipe App</h2>
      <div className="recipes-grid">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}
export default Recipes;