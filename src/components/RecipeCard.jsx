function RecipeCard({ meal }) {
  return (
    <div className="recipe-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <p>Area: {meal.strArea}</p>
      <p>Category: {meal.strCategory}</p>

      <button>Show Recipe</button>
    </div>
  );
}
export default RecipeCard;