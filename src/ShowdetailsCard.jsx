import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { Heart, ArrowLeft, Youtube } from 'lucide-react'

const ShowdetailsCard = ({ handleFavourite, isFavourite }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        if (data.meals) setMeal(data.meals[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMeal();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-10 h-10 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!meal) return <p className="text-center mt-20 text-gray-500">Recipe not found.</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ ingredient: ing, measure: measure || '' });
    }
  }

  const fav = isFavourite(meal.idMeal);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-72 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 bg-white backdrop-blur-sm text-blue-900 p-2 rounded-full shadow hover:bg-white/80 transition"
        >
          ← Back to Home
        </button>

        <button
          onClick={() => handleFavourite(meal)}
          className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all ${
            fav ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className="w-5 h-5" fill={fav ? 'white' : 'none'} />
        </button>

        <div className="absolute bottom-4 left-6 text-white">
          <h1 className="text-2xl md:text-4xl font-bold drop-shadow-lg">{meal.strMeal}</h1>
          <div className="flex gap-2 mt-2 flex-wrap">
            {meal.strArea && (
              <span className="bg-orange-400 text-white text-xs px-3 py-1 rounded-full">
                {meal.strArea}
              </span>
            )}
            {meal.strCategory && (
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                {meal.strCategory}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {ingredients.map((item, idx) => (
                <li key={idx} className="flex justify-between text-sm border-b border-gray-100 pb-1">
                  <span className="text-blue-900 font-medium">{item.ingredient}</span>
                  <span className="text-gray-500">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-4">Instructions</h2>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
              {meal.strInstructions}
            </p>
          </div>

          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl shadow hover:bg-red-700 transition w-fit"
            >
              <Youtube className="w-5 h-5" />
              Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowdetailsCard;