import { useState } from "react";
import useSearch from "../../hooks/useSearch";

interface UseAutocompleteProps<T extends { id: string; label: string }> {
  fetchFn: (query: string) => Promise<T[]>;
  debounceMs?: number;
  onChange?: (selected: T[]) => void;
}

function useAutocomplete<T extends { id: string; label: string }>({
  fetchFn,
  debounceMs = 300,
  onChange,
}: UseAutocompleteProps<T>) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const { results, isLoading, error, search } = useSearch(fetchFn, debounceMs);

  const handleInputChange = (value: string) => {
    setQuery(value);

    if (value.length < 3) {
      setIsOpen(false);
      if (value.length === 0) onChange?.([]);
      return;
    }

    setIsOpen(true);
    search(value);
  };

  const handleSelect = (option: T) => {
    onChange?.([option]);
    setQuery(option.label);
    setIsOpen(false);
  };

  return {
    isOpen,
    query,
    results,
    isLoading,
    error,
    handleInputChange,
    handleSelect,
  };
}
export default useAutocomplete;
