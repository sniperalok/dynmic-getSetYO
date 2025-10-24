import { useState, useEffect } from 'react';
import '../styles/PaginatedList.css';

const mockPaginatedAPI = (page, pageSize = 5) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.05) {
        reject(new Error('Failed to load data'));
        return;
      }

      const totalItems = 23;
      const startIndex = (page - 1) * pageSize;
      const endIndex = Math.min(startIndex + pageSize, totalItems);

      const items = Array.from({ length: endIndex - startIndex }, (_, i) => ({
        id: startIndex + i + 1,
        title: `Item ${startIndex + i + 1}`,
        description: `This is item number ${startIndex + i + 1} from the paginated list.`,
      }));

      resolve({
        items,
        hasMore: endIndex < totalItems,
        total: totalItems,
        page,
        pageSize,
      });
    }, 800);
  });
};

export const PaginatedList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await mockPaginatedAPI(page);
      setItems(prev => [...prev, ...response.items]);
      setHasMore(response.hasMore);
      setPage(prev => prev + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div className="paginated-container">
      <h2>Paginated List with Load More</h2>

      {error && (
        <div className="error-banner">
          <p>⚠️ {error}</p>
          <button onClick={loadMore}>Try Again</button>
        </div>
      )}

      <div className="items-list">
        {items.map(item => (
          <div key={item.id} className="item-card">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading more items...</p>
        </div>
      )}

      {hasMore && !loading && (
        <button className="load-more-btn" onClick={loadMore}>
          Load More
        </button>
      )}

      {!hasMore && items.length > 0 && (
        <p className="end-message">✓ All items loaded ({items.length} total)</p>
      )}
    </div>
  );
};
