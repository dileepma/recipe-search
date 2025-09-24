import React, { useState } from 'react';
import RecipeDetails from './RecipeDetails';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="recipe-card">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
      <p>Category: {recipe.strCategory}</p>
      <button onClick={() => setShowDetails(true)}>View Recipe</button>

      {showDetails && (
        <RecipeDetails recipeId={recipe.idMeal} onClose={() => setShowDetails(false)} />
      )}
    </div>
  );
};

export default RecipeCard;
