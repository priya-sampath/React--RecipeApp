import React, { useEffect, useState } from 'react'
import Logo from './assets/logo.png'
import { Heart, Search as SearchIcon, ChevronDown } from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router'

export const Navbar = ({ favouriteCount = 0 }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const [areas, setAreas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [ingredients, setIngredients] = useState([]);

  const [openDropdown, setOpenDropdown] = useState(null); 

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [resA, resC, resI] = await Promise.all([
          fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list'),
          fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list'),
          fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list'),
        ]);
        const [dataA, dataC, dataI] = await Promise.all([resA.json(), resC.json(), resI.json()]);
        if (dataA.meals) setAreas(dataA.meals);
        if (dataC.meals) setCategories(dataC.meals);
        if (dataI.meals) setIngredients(dataI.meals);
      } catch (err) {
        console.error('Fetch error:', err);
      }
    };
    fetchAll();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/content?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleDropdownSelect = (type, value) => {
    setOpenDropdown(null);
    navigate(`/content?${type}=${encodeURIComponent(value)}`);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(prev => prev === name ? null : name);
  };

  const DropdownMenu = ({ label, name, items, labelKey }) => (
    <div className="relative">
      <button
        onClick={() => toggleDropdown(name)}
        className="flex items-center gap-1 bg-white text-blue-900 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-blue-50 transition-all"
      >
        {label} <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === name ? 'rotate-180' : ''}`} />
      </button>
      {openDropdown === name && (
        <div className="absolute top-10 left-0 bg-white rounded-xl shadow-2xl z-50 max-h-72 overflow-y-auto w-48 border border-gray-100">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleDropdownSelect(name, item[labelKey])}
              className="w-full text-left px-4 py-2 text-sm text-blue-900 hover:bg-orange-50 hover:text-orange-600 transition-colors"
            >
              {item[labelKey]}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full bg-orange-400 sticky top-0 z-50 shadow-md">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/">
          <img src={Logo} alt="Logo" className="w-16 brightness-125 cursor-pointer" />
        </Link>

        {/* Dropdowns */}
        <div className="hidden md:flex items-center gap-3">
          <DropdownMenu label="Area" name="area" items={areas} labelKey="strArea" />
          <DropdownMenu label="Category" name="category" items={categories} labelKey="strCategory" />
          <DropdownMenu label="Ingredient" name="ingredient" items={ingredients} labelKey="strIngredient" />
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white px-4 py-2 rounded-full w-48 md:w-64 outline-none text-blue-900 text-sm pr-10"
              placeholder="Search recipes..."
            />
            <button type="submit">
              <SearchIcon className="absolute top-2.5 right-3 w-4 h-4 cursor-pointer text-blue-900" />
            </button>
          </form>

          <Link to="/favourites" className="relative">
            <button className="bg-transparent cursor-pointer p-1">
              <Heart className="text-blue-900 w-6 h-6" fill="white" />
            </button>
            {favouriteCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-blue-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">
                {favouriteCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <div className="md:hidden flex gap-2 px-4 pb-3">
        <DropdownMenu label="Area" name="area" items={areas} labelKey="strArea" />
        <DropdownMenu label="Category" name="category" items={categories} labelKey="strCategory" />
        <DropdownMenu label="Ingredient" name="ingredient" items={ingredients} labelKey="strIngredient" />
      </div>
    </div>
  );
};