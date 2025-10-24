import { useState, useEffect, useRef } from 'react';

const cache = new Map();

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const retryCountRef = useRef(0);

  const fetchData = async () => {
    if (cache.has(url)) {
      setData(cache.get(url));
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      cache.set(url, result);
      setData(result);
      retryCountRef.current = 0;
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  const retry = () => {
    retryCountRef.current += 1;
    cache.delete(url);
    fetchData();
  };

  return { data, error, loading, retry };
};
