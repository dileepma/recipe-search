import React, { useState } from 'react';
import RecipeCard from './RecipeCard';
import './RecipeFinder.css';

const RecipeFinder = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [warnMsg, setWarnMsg] = useState('');

  const searchRecipes = async () => {
    if (!searchTerm) {
      setWarnMsg("Please enter a recipe name");
      setRecipes([]);
      return;
    }

    setWarnMsg(""); // clear previous warning
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
      );
      const data = await response.json();

      if (!data.meals) {
        setWarnMsg("No recipes found");
        setRecipes([]);
        return;
      }

      setRecipes(data.meals); // array of recipes
    } catch (error) {
      setWarnMsg("Error fetching recipes");
      setRecipes([]);
    }
  };

  return (
    <div className="recipe-finder">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a recipe..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={searchRecipes}>Search</button>
      </div>

      {warnMsg && <p className="warning">{warnMsg}</p>}

      <div className="recipe-list">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default RecipeFinder;
