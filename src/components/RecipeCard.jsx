import { useEffect, useState } from 'react';
// Import the custom hook to use the CookList context
import { useCookList } from '../contexts/CookListContext';

function RecipeCard({ recipe }) {
  // Use context to manage "Want to Cook" list
  const { addToCookList, removeFromCookList, isInCookList } = useCookList();
  const [isFavorite, setIsFavorite] = useState(false);
  // Check if the recipe is already in the "Want to Cook" list
  const inCookList = isInCookList(recipe.id);

  const handleCookListClick = () => {
    if (inCookList) {
      removeFromCookList(recipe.id);
    } else {
      addToCookList(recipe);
    }
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipe')) || [];
    const isRecipeFavorite = favorites.some(fav => fav.id === recipe.id);
    setIsFavorite(isRecipeFavorite);
  }, [recipe.id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipe')) || [];
    
    if (isFavorite) {
      const updatedFavorites = favorites.filter(fav => fav.id !== recipe.id);
      localStorage.setItem('favoriteRecipe', JSON.stringify(updatedFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(recipe);
      localStorage.setItem('favoriteRecipe', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <img 
          src={recipe.image} 
          alt={recipe.title}
        />
      </div>
      <div className="recipe-info">
        <h3 className="recipe-title">{recipe.title}</h3>
        <div className="recipe-details">
          <span className="recipe-time">⏱️ {recipe.readyInMinutes} min</span>
          <span className="recipe-servings">🍽️ {recipe.servings} servings</span>
        </div>
        <button 
          className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
          onClick={toggleFavorite}
        >
          {isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
        </button>
        {/* 4. Implement button that adds and removes element from context */}
        <button 
          className={`cook-list-button ${inCookList ? 'added' : ''}`}
          onClick={handleCookListClick}
        >
          {inCookList ? '✓ Want to Cook' : '+ Want to Cook'}
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;