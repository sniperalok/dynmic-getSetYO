import { useFetch } from '../hooks/useFetch';
import '../styles/PostList.css';

export const PostList = () => {
  const { data, error, loading, retry } = useFetch(
    'https://httpbin.org/delay/2?query=abcd'
  );

  return (
    <div className="post-list-container">
      <h2>Posts from Remote API</h2>

      {loading && <div className="spinner"></div>}

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={retry}>Retry</button>
        </div>
      )}

      {data && (
        <div className="posts">
          <pre className="data-display">{JSON.stringify(data, null, 2)}</pre>
          <p className="info-text">
            Data cached! Refresh the page and it will load instantly.
          </p>
        </div>
      )}
    </div>
  );
};
