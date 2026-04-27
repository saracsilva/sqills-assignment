import { useState } from "react";
import useSearch from "../../hooks/useSearch";

interface UseAutocompleteProps<T extends { id: string; label: string }> {
  fetchFn: (query: string) => Promise<T[]>;
  debounceMs?: number;
  onChange?: (selected: T[]) => void;
  multiple?: boolean;
}

function useAutocomplete<T extends { id: string; label: string }>({
  fetchFn,
  debounceMs = 300,
  onChange,
  multiple,
}: UseAutocompleteProps<T>) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<T[]>([]);

  const { results, isLoading, error, search } = useSearch(fetchFn, debounceMs);

  const filteredResults = multiple
    ? results.filter((r) => !selectedOptions.some((s) => s.id === r.id))
    : results;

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
    if (multiple) {
      const newSelected = [...selectedOptions, option];
      setSelectedOptions(newSelected);
      onChange?.(newSelected);
      setQuery("");
    } else {
      onChange?.([option]);
      setQuery(option.label);
    }
    setIsOpen(false);
  };

  return {
    isOpen,
    query,
    filteredResults,
    selectedOptions,
    isLoading,
    error,
    handleInputChange,
    handleSelect,
  };
}
export default useAutocomplete;
