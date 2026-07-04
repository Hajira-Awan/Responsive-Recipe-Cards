import React, { useState } from 'react';
import './index.css';

const recipes = [
  {
    id: 1,
    title: 'Classic Margherita Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    description: 'A traditional Italian pizza with fresh basil, mozzarella, and tomatoes.',
    ingredients: ['Pizza dough', 'San Marzano tomatoes', 'Fresh mozzarella', 'Fresh basil leaves', 'Extra virgin olive oil', 'Salt'],
    tags: ['Italian', 'Vegetarian'],
    time: '45 mins'
  },
  {
    id: 2,
    title: 'Spicy Thai Basil Chicken',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=800',
    description: 'A quick and spicy Thai stir-fry with fragrant basil and chili.',
    ingredients: ['Chicken breast', 'Thai basil', 'Bird\'s eye chilies', 'Garlic', 'Soy sauce', 'Oyster sauce', 'Fish sauce', 'Sugar'],
    tags: ['Thai', 'Spicy'],
    time: '20 mins'
  },
  {
    id: 3,
    title: 'Creamy Mushroom Risotto',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800',
    description: 'Rich, comforting Italian rice dish with earthy mushrooms and parmesan.',
    ingredients: ['Arborio rice', 'Mushrooms', 'Chicken broth', 'White wine', 'Onion', 'Garlic', 'Parmesan cheese', 'Butter'],
    tags: ['Italian', 'Comfort'],
    time: '40 mins'
  },
  {
    id: 4,
    title: 'Avocado Toast with Egg',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate healthy breakfast with sourdough, smashed avocado, and a poached egg.',
    ingredients: ['Sourdough bread', 'Ripe avocado', 'Eggs', 'Lemon juice', 'Red pepper flakes', 'Salt and pepper', 'Olive oil'],
    tags: ['Breakfast', 'Healthy'],
    time: '10 mins'
  },
  {
    id: 5,
    title: 'Chocolate Lava Cake',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
    description: 'Decadent chocolate dessert with a gooey, warm center.',
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour', 'Vanilla extract', 'Pinch of salt'],
    tags: ['Dessert', 'Baking'],
    time: '30 mins'
  }
];

function RecipeCard({ recipe }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="recipe-card" onClick={() => setExpanded(!expanded)}>
      <div className="image-wrapper">
        <img src={recipe.image} alt={recipe.title} className="recipe-image" />
        <div className="image-overlay"></div>
        <div className="recipe-time">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          {recipe.time}
        </div>
      </div>
      
      <div className="card-body">
        <div className="tags">
          {recipe.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        
        <h2 className="recipe-title">{recipe.title}</h2>
        <p className="recipe-description">{recipe.description}</p>
        
        <div className={`ingredients-wrapper ${expanded ? 'expanded' : ''}`}>
          <div className="ingredients-inner">
            <h3 className="ingredients-title">Ingredients</h3>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, idx) => (
                <li key={idx}>
                  <div className="bullet"></div>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div className={`expand-btn ${expanded ? 'active' : ''}`}>
        <span className="expand-text">{expanded ? 'Hide Ingredients' : 'View Ingredients'}</span>
        <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-container">
      <div className="ambient-background"></div>
      
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Culinary <span>Masterpieces</span></h1>
          <p className="hero-subtitle">Elevate your home cooking with our curated selection of premium recipes, designed for flavor and elegance.</p>
        </div>
      </header>
      
      <main className="recipes-grid">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </main>
    </div>
  );
}

export default App;
