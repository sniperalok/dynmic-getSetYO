import { useState, useEffect } from 'react';
import '../styles/FilterableProductList.css';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 29 },
  { id: 3, name: 'USB-C Cable', category: 'Accessories', price: 15 },
  { id: 4, name: 'Monitor 4K', category: 'Electronics', price: 599 },
  { id: 5, name: 'Keyboard Mechanical', category: 'Accessories', price: 149 },
  { id: 6, name: 'Phone Stand', category: 'Accessories', price: 25 },
  { id: 7, name: 'Headphones', category: 'Electronics', price: 199 },
  { id: 8, name: 'Desk Lamp', category: 'Furniture', price: 79 },
  { id: 9, name: 'Office Chair', category: 'Furniture', price: 399 },
  { id: 10, name: 'Desk Organizer', category: 'Accessories', price: 35 },
];

export const FilterableProductList = () => {
  const [products] = useState(MOCK_PRODUCTS);
  const [nameFilter, setNameFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [filteredProducts, setFilteredProducts] = useState(products);

  const categories = ['', ...new Set(products.map(p => p.category))];

  useEffect(() => {
    const params = new URLSearchParams();
    if (nameFilter) params.set('name', nameFilter);
    if (categoryFilter) params.set('category', categoryFilter);
    if (priceRange[0] !== 0 || priceRange[1] !== 1500) {
      params.set('minPrice', priceRange[0]);
      params.set('maxPrice', priceRange[1]);
    }
    window.history.replaceState({}, '', `?${params.toString()}`);
  }, [nameFilter, categoryFilter, priceRange]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('name')) setNameFilter(params.get('name'));
    if (params.has('category')) setCategoryFilter(params.get('category'));
    if (params.has('minPrice') || params.has('maxPrice')) {
      setPriceRange([
        parseInt(params.get('minPrice')) || 0,
        parseInt(params.get('maxPrice')) || 1500,
      ]);
    }
  }, []);

  useEffect(() => {
    const filtered = products.filter(product => {
      const nameMatch = product.name.toLowerCase().includes(nameFilter.toLowerCase());
      const categoryMatch = !categoryFilter || product.category === categoryFilter;
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      return nameMatch && categoryMatch && priceMatch;
    });
    setFilteredProducts(filtered);
  }, [nameFilter, categoryFilter, priceRange, products]);

  const handleMinPriceChange = (e) => {
    const newMin = parseInt(e.target.value);
    if (newMin <= priceRange[1]) {
      setPriceRange([newMin, priceRange[1]]);
    }
  };

  const handleMaxPriceChange = (e) => {
    const newMax = parseInt(e.target.value);
    if (newMax >= priceRange[0]) {
      setPriceRange([priceRange[0], newMax]);
    }
  };

  return (
    <div className="filterable-container">
      <h1>Product Catalog</h1>

      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="name-filter">Search by Name:</label>
          <input
            id="name-filter"
            type="text"
            placeholder="e.g., Laptop"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category:</label>
          <select
            id="category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat || 'All Categories'}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group price-range">
          <label>Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
          <div className="slider-container">
            <input
              type="range"
              min="0"
              max="1500"
              value={priceRange[0]}
              onChange={handleMinPriceChange}
              className="slider min-slider"
            />
            <input
              type="range"
              min="0"
              max="1500"
              value={priceRange[1]}
              onChange={handleMaxPriceChange}
              className="slider max-slider"
            />
          </div>
        </div>
      </div>

      <div className="results-info">
        <p>Showing {filteredProducts.length} of {products.length} products</p>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="price">${product.price}</p>
            </div>
          ))
        ) : (
          <p className="no-results">No products found matching your filters.</p>
        )}
      </div>
    </div>
  );
};
