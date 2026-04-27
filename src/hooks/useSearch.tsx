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
  const [isTyping, setIsTyping] = useState(false);

  const search = (query: string) => {
    setIsTyping(true);

    if (!query) {
      setResults([]);
      return;
    }

    debounce(async () => {
      setIsTyping(false);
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

  return { results, isLoading, error, search, isTyping };
}

export default useSearch;
