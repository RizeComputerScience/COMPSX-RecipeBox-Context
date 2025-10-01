import RecipeGrid from '../components/RecipeGrid';
// 1. Import the custom hook to use the CookList context
import { useCookList } from '../contexts/CookListContext';

function WantToCook() {
    // 2. Use the custom hook to access the cookList from context
  const { cookList } = useCookList();

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>Want to Cook</h2>
        <p>Recipes you're planning to make</p>
      </div>
      {cookList.length > 0 ? (
        <RecipeGrid recipes={cookList} />
      ) : (
        <div className="empty-state">
          <p>No recipes in your cook list yet. Start adding some from the home page!</p>
        </div>
      )}
    </main>
  );
};

export default WantToCook;