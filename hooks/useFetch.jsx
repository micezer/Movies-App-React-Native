import { useEffect, useState } from "react";

const useFetch = (options = {}) => {
  const { apiPath = "", queryTerm = "" } = options;
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "d60d220166b72adbeb5529087f614ffb";

  useEffect(() => {
    if (!apiPath) return;

    async function fetchMovies() {
      setLoading(true);
      setError(null);

      try {
        const encodedQuery = encodeURIComponent(queryTerm);
        const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${API_KEY}${
          queryTerm ? `&query=${encodedQuery}` : ""
        }`;

        console.log("Fetching URL:", url);

        const res = await fetch(url);

        if (res.status === 401) {
          throw new Error("API Key inválida o expirada. Verifica tu API key.");
        }

        if (res.status === 404) {
          throw new Error("Recurso no encontrado.");
        }

        if (!res.ok) {
          throw new Error(`Error ${res.status}: ${res.statusText}`);
        }

        const jsonData = await res.json();
        setData(jsonData.results || []);
      } catch (err) {
        setError(err.message);
        setData([]);
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [apiPath, queryTerm, API_KEY]);

  return { data, error, loading };
};

export default useFetch;
