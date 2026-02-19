import React, { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router'

const Content = ({ handleFavourite, isFavourite }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const search = params.get('search');
  const area = params.get('area');
  const category = params.get('category');
  const ingredient = params.get('ingredient');

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      setMeals([]);

      try {
        let url = '';

        if (search) {
          url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`;
          setTitle(`Results for "${search}"`);
        } else if (area) {
          url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`;
          setTitle(`${area} Recipes`);
        } else if (category) {
          url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`;
          setTitle(`${category} Recipes`);
        } else if (ingredient) {
          url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`;
          setTitle(`Recipes with ${ingredient}`);
        }

        if (!url) { setLoading(false); return; }

        const res = await fetch(url);
        const data = await res.json();
        setMeals(data.meals || []);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [location.search]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-blue-900 font-medium mb-6 hover:text-orange-500 transition-colors"
        >
          ← Back to Home
        </button>

        {title && (
          <h2 className="text-2xl font-bold text-blue-900 mb-6">{title}</h2>
        )}

        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && meals.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-24 text-gray-400">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-lg font-medium">No recipes found.</p>
            <p className="text-sm mt-1">Try a different search or filter.</p>
          </div>
        )}

        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map(meal => {
              const fav = isFavourite(meal.idMeal);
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
                      fav ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={fav ? 'white' : 'none'} />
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
  );
};

export default Content;