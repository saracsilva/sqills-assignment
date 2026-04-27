import TextField from "./TextField";
import useAutocomplete from "./autocomplete/useAutocomplete";
import HighlightMatch from "./autocomplete/AutocompleteHighlightMatch";
import AutocompleteDropdown from "./autocomplete/AutocompleteDropdown";
import Box from "@mui/material/Box";

interface AutocompleteProps<T extends { id: string; label: string }> {
  fetchFn: (query: string) => Promise<T[]>;
  onChange?: (selected: T[]) => void;
  label?: string;
  id?: string;
  placeholder?: string;
  error?: string;
}

function Autocomplete<T extends { id: string; label: string }>({
  fetchFn,
  label = "",
  id = "",
  placeholder = "",
  onChange,
  error = "",
}: AutocompleteProps<T>) {
  const { isOpen, query, results, isLoading, handleInputChange, handleSelect } =
    useAutocomplete({
      fetchFn,
      onChange,
    });

  return (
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
        slotProps={{
          htmlInput: {
            role: "combobox",
            "aria-autocomplete": "list",
          },
        }}
      />

      {isOpen && (
        <AutocompleteDropdown
          results={results}
          isLoading={isLoading}
          query={query}
          id={id}
          label={label}
          handleSelect={handleSelect}
        />
      )}
    </Box>
  );
}

export default Autocomplete;
