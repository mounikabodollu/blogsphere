import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If no URL, do nothing
    if (!url) return;

    const controller = new AbortController();

    // Reset state for new request
    setLoading(true);
    setData(null);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        // Ignore abort errors
        if (err.name === "AbortError") return;

        setError(err.message);
        setLoading(false);
      });

    // Cleanup: abort fetch when component unmounts
    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}