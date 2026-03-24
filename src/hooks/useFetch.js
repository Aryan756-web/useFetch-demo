import { useState, useEffect, useCallback } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // starting as true
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true); // everytime we fetch again
    setError(null);

    try {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Something went wrong while fetching");
      }

      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error };
};

export default useFetch;