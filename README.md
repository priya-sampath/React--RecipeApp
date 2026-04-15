# 🍽️ Recipe Search App

A React-based recipe discovery app powered by [TheMealDB API](https://www.themealdb.com/). Search for recipes, browse by area, category or ingredient, save your favourites, and view full recipe details.
Link - https://recipeapp-r.netlify.app/
---

## 🚀 Features

- **Hero Banner** — Displays a random featured recipe on the home page with a save button
- **Random Recipe Grid** — Shows 12 random mixed recipes below the hero with a refresh option
- **Search** — Search recipes by name via the navbar search bar
- **Dropdown Filters** — Browse by Area, Category, or Ingredient using navbar dropdowns
- **Recipe Cards** — Clean card layout with heart icon to toggle favourites
- **Favourites** — Save and manage your favourite recipes, persisted in React state
- **Recipe Detail Page** — Full recipe view with ingredients, instructions, and YouTube link
- **Responsive Design** — Works across mobile, tablet, and desktop

---

## 🗂️ Project Structure

```
src/
├── assets/
│   └── logo.png
├── App.jsx              # Root component, holds favourites state
├── Navbar.jsx           # Sticky navbar with search + 3 dropdowns
├── Hero.jsx             # Home page hero + random recipe grid
├── Content.jsx          # Filtered/searched recipe results page
├── Favourites.jsx       # Saved favourites page
└── ShowdetailsCard.jsx  # Full recipe detail page
```


## 🧰 Tech Stack

| React 18
| React Router v7
| Tailwind CSS
| Lucide React
| TheMealDB API
| Vite


## 📡 API Reference

All data is fetched from the free [TheMealDB API](https://www.themealdb.com/api.php):

