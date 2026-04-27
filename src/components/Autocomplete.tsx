import TextField from "./TextField";
import useAutocomplete from "./autocomplete/useAutocomplete";
import AutocompleteDropdown from "./autocomplete/AutocompleteDropdown";
import AutocompleteChips from "./autocomplete/AutocompleteChips";
import Box from "@mui/material/Box";

interface AutocompleteProps<T extends { id: string; label: string }> {
  fetchFn: (query: string) => Promise<T[]>;
  onChange?: (selected: T[]) => void;
  label?: string;
  id?: string;
  placeholder?: string;
  error?: string;
  multiple?: boolean;
}

function Autocomplete<T extends { id: string; label: string }>({
  fetchFn,
  label = "",
  id = "",
  placeholder = "",
  onChange,
  error = "",
  multiple,
}: AutocompleteProps<T>) {
  const {
    isOpen,
    query,
    filteredResults,
    selectedOptions,
    isLoading,
    handleInputChange,
    handleSelect,
    handleRemove,
    handleBlur,
    handleKeyDown,
    highlightedIndex,
  } = useAutocomplete({
    fetchFn,
    onChange,
    multiple,
  });

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ position: "relative", width: "100%" }}>
        <TextField
          value={query}
          id={id}
          label={label}
          placeholder={placeholder}
          error={!!error}
          helperText={error}
          onChange={(e) => {
            handleInputChange(e.target.value);
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          slotProps={{
            htmlInput: {
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": isOpen,
              "aria-controls": id ? `${id}-listbox` : "autocomplete-listbox",
              "aria-activedescendant":
                highlightedIndex >= 0
                  ? `${id}-option-${highlightedIndex}`
                  : undefined,
            },
          }}
        />

        {isOpen && (
          <AutocompleteDropdown
            filteredResults={filteredResults}
            isLoading={isLoading}
            query={query}
            id={id}
            label={label}
            handleSelect={handleSelect}
            highlightedIndex={highlightedIndex}
          />
        )}
      </Box>
      {multiple && selectedOptions.length > 0 && (
        <AutocompleteChips
          selectedOptions={selectedOptions}
          handleRemove={handleRemove}
        />
      )}
    </Box>
  );
}

export default Autocomplete;
