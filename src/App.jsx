import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { Navbar } from './Navbar';
import  Hero  from './Hero';
import Content from './Content';
import { Favourites } from './Favourites';
import ShowdetailsCard from './ShowdetailsCard';

function App() {
  const [favourites, setFavourites] = useState([]);

  const handleFavourite = (meal) => {
    setFavourites(prev => {
      const exists = prev.find(f => f.idMeal === meal.idMeal);
      if (exists) return prev.filter(f => f.idMeal !== meal.idMeal);
      return [...prev, meal];
    });
  };

  const isFavourite = (idMeal) => favourites.some(f => f.idMeal === idMeal);

  return (
    <Router>
      <Navbar favouriteCount={favourites.length} />
      <Routes>
        <Route path="/" element={
          <Hero
            favourites={favourites}
            handleFavourite={handleFavourite}
            isFavourite={isFavourite}
          />
        } />
        <Route path="/content" element={
          <Content
            favourites={favourites}
            handleFavourite={handleFavourite}
            isFavourite={isFavourite}
          />
        } />
        <Route path="/favourites" element={
          <Favourites
            favourites={favourites}
            handleFavourite={handleFavourite}
          />
        } />
        <Route path="/recipe/:id" element={
          <ShowdetailsCard
            favourites={favourites}
            handleFavourite={handleFavourite}
            isFavourite={isFavourite}
          />
        } />
      </Routes>
    </Router>
  )
}

export default App