import { useState } from "react";
import useSearch from "../../hooks/useSearch";

interface UseAutocompleteProps<T extends { id: string; label: string }> {
  fetchFn: (query: string) => Promise<T[]>;
  debounceMs?: number;
}

function useAutocomplete<T extends { id: string; label: string }>({
  fetchFn,
  debounceMs = 300,
}: UseAutocompleteProps<T>) {
  const [query, setQuery] = useState("");
  const { results, isLoading, error, search } = useSearch(fetchFn, debounceMs);

  const handleInputChange = (value: string) => {
    setQuery(value);

    search(value);
  };
  return { query, results, isLoading, error, handleInputChange };
}
export default useAutocomplete;
