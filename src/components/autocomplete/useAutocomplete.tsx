import { useState, useEffect } from "react";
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
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const { results, isLoading, error, search, isTyping } = useSearch(
    fetchFn,
    debounceMs,
  );

  useEffect(() => {
    if (!isTyping && query.length >= 3) {
      setIsOpen(true);
    }
  }, [isTyping]);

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

    setIsOpen(false);
    search(value);
    setHighlightedIndex(-1);
  };

  const handleBlur = () => {
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setHighlightedIndex(-1);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen || !filteredResults.length) return;
      setHighlightedIndex((prev) =>
        prev < filteredResults.length - 1 ? prev + 1 : 0,
      );
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen || !filteredResults.length) return;
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredResults.length - 1,
      );
      return;
    }

    if (
      e.key === "Backspace" &&
      multiple &&
      query === "" &&
      selectedOptions.length > 0
    ) {
      const lastOption = selectedOptions[selectedOptions.length - 1];
      handleRemove(lastOption);
      return;
    }

    if (e.key === "Enter") {
      if (
        isOpen &&
        highlightedIndex >= 0 &&
        filteredResults[highlightedIndex]
      ) {
        e.preventDefault();
        handleSelect(filteredResults[highlightedIndex]);
        setHighlightedIndex(-1);
      }
      return;
    }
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

  const handleRemove = (option: T) => {
    const newSelected = selectedOptions.filter((s) => s.id !== option.id);
    setSelectedOptions(newSelected);
    onChange?.(newSelected);
  };

  const handleClearAll = () => {
    setSelectedOptions([]);
    setQuery("");
    onChange?.([]);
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
    handleBlur,
    handleKeyDown,
    highlightedIndex,
    handleRemove,
    handleClearAll,
  };
}
export default useAutocomplete;
