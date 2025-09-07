import { useState, useEffect } from "react";
import { apiCLient } from "../lib/api-client";
import { STARS } from "../utils/constants";

export const useStarsSystem = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStarsSystem = async () => {
      try {
        setLoading(true);
        const response = await apiCLient.get(STARS);
        setData(response.data.data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStarsSystem();
  }, []);

  return { data, loading, error };
};
