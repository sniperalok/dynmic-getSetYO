import { useState } from 'react'
import './App.css'
import { FilterableProductList } from './components/FilterableProductList'
import { PostList } from './components/PostList'
import { PaginatedList } from './components/PaginatedList'

function App() {
  const [activeTab, setActiveTab] = useState('products')

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dynamic Filterable List Demo</h1>
        <nav className="tab-nav">
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products (Core + Bonus)
          </button>
          <button
            className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Posts (useFetch Hook)
          </button>
          <button
            className={`tab-btn ${activeTab === 'paginated' ? 'active' : ''}`}
            onClick={() => setActiveTab('paginated')}
          >
            Paginated (Load More)
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'products' && <FilterableProductList />}
        {activeTab === 'posts' && <PostList />}
        {activeTab === 'paginated' && <PaginatedList />}
      </main>
    </div>
  )
}

export default App
