import React, { useEffect, useState } from 'react'
import { Play, Bookmark, BookmarkCheck, Heart } from 'lucide-react'
import { useNavigate } from 'react-router'

function Hero({ favourites = [], handleFavourite = () => {}, isFavourite = () => false }) {
  const [recipe, setRecipe] = useState(null);
  const [randomMeals, setRandomMeals] = useState([]);
  const [loadingRandom, setLoadingRandom] = useState(true);
  const navigate = useNavigate();

  const fetchrecipe = async () => {
    try {
      const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      const data = await res.json();
      if (data.meals && data.meals.length > 0) {
        setRecipe(data.meals[0]);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const fetchRandomMeals = async () => {
    setLoadingRandom(true);
    try {
      const promises = Array.from({ length: 15 }, () =>
        fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(r => r.json())
      );
      const results = await Promise.all(promises);
      const meals = results.map(d => d.meals?.[0]).filter(Boolean);

      const seen = new Set();
      const unique = [];
      for (const meal of meals) {
        if (!seen.has(meal.idMeal)) {
          seen.add(meal.idMeal);
          unique.push(meal);
        }
      }
      setRandomMeals(unique.slice(0, 12));
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoadingRandom(false);
    }
  };

  useEffect(() => {
    fetchrecipe();
    fetchRandomMeals();
  }, []);

  const fav = recipe ? isFavourite(recipe.idMeal) : false;

  return (
    <div>
      {!recipe ? (
        <div className="flex justify-center items-center h-96 bg-gray-900">
          <div className="w-10 h-10 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />
        </div>
        ) : (
        <div className="relative text-white">
          <img
            src={`${recipe.strMealThumb}/preview`}
            alt={recipe.strMeal}
            className="w-full h-120 object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute bottom-10 left-8 right-8">
            <span className="bg-orange-400 text-white text-xs px-3 py-1 rounded-full mb-3 inline-block">
              {recipe.strCategory} • {recipe.strArea}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg mb-4 max-w-2xl">
              {recipe.strMeal}
            </h1>

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-full font-medium transition-all"
              >
                <Play className="w-4 h-4" />
                View Recipe
              </button>

              <button
                onClick={() => handleFavourite(recipe)}
                className={`flex items-center gap-2 py-3 px-5 rounded-full font-medium transition-all ${
                  fav
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-blue-900 hover:bg-gray-100'
                }`}
              >
                {fav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {fav ? 'Saved' : 'Save for Later'}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Explore Recipes</h2>
              <p className="text-gray-500 text-sm mt-1">Discover something delicious today</p>
            </div>
            <button
              onClick={fetchRandomMeals}
              disabled={loadingRandom}
              className="text-sm bg-orange-400 hover:bg-orange-500 disabled:opacity-50 text-white px-4 py-2 rounded-full font-medium transition-all"
            >
              {loadingRandom ? 'Loading...' : 'Refresh ↻'}
            </button>
          </div>
          {loadingRandom ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow animate-pulse overflow-hidden">
                  <div className="w-full h-48 bg-gray-200" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {randomMeals.map(meal => {
                const mealFav = isFavourite(meal.idMeal);
                return (
                  <div
                    key={meal.idMeal}
                    onClick={() => navigate(`/recipe/${meal.idMeal}`)}
                    className="relative bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); handleFavourite(meal); }}
                      className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all ${
                        mealFav ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={mealFav ? 'white' : 'none'} />
                    </button>

                    <div className="p-4">
                      <h3 className="text-blue-900 font-semibold text-sm leading-snug line-clamp-2">
                        {meal.strMeal}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {meal.strArea && (
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                            {meal.strArea}
                          </span>
                        )}
                        {meal.strCategory && (
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                            {meal.strCategory}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Hero;