import { supabase } from "../lib/supabaseClient";
import { useState, useEffect } from "react";

export default function useFetch(tableName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getData() {
      try {
        setLoading(true);
        const { data, error } = await supabase.from(tableName).select("*");
        if (error) throw error;
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [tableName]);

  return { data, setData, loading, error };
}