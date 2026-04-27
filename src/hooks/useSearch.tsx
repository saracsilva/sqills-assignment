import { useState } from "react";
import useDebounce from "./useDebounce";

function useSearch<T>(
  fetchFn: (query: string) => Promise<T[]>,
  debounceMs: number,
) {
  const { debounce } = useDebounce(debounceMs);
  const [results, setResults] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = (query: string) => {
    if (!query) {
      setResults([]);
      return;
    }

    debounce(async () => {
      setIsLoading(true);
      try {
        const data = await fetchFn(query);
        setResults(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    });
  };

  return { results, isLoading, error, search };
}

export default useSearch;
