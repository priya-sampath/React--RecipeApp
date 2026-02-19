import React from 'react'
import { Heart, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router'

export const Favourites = ({ favourites, handleFavourite }) => {
  const navigate = useNavigate();

  if (favourites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-gray-400">
        <Heart className="w-16 h-16 mb-4 text-orange-200" />
        <p className="text-xl font-medium">No favourites yet!</p>
        <p className="text-sm mt-1">Save recipes by clicking the heart icon.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 flex items-center gap-2 text-blue-900 font-medium hover:text-orange-500 transition-colors"
        >
          ← Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-blue-900 font-medium mb-6 hover:text-orange-500 transition-colors"
        >
          ← Back to Home
        </button>

        <h2 className="text-2xl font-bold text-blue-900 mb-6">
          Your Favourites ({favourites.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favourites.map(meal => (
            <div
              key={meal.idMeal}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group cursor-pointer"
              onClick={() => navigate(`/recipe/${meal.idMeal}`)}
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button
                onClick={(e) => { e.stopPropagation(); handleFavourite(meal); }}
                className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white shadow-md hover:bg-red-600 transition-all"
                title="Remove from favourites"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="p-4">
                <h3 className="text-blue-900 font-semibold text-sm leading-snug line-clamp-2">
                  {meal.strMeal}
                </h3>
                {meal.strArea && (
                  <span className="inline-block mt-2 text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                    {meal.strArea}
                  </span>
                )}
                {meal.strCategory && (
                  <span className="inline-block mt-2 ml-1 text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                    {meal.strCategory}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};