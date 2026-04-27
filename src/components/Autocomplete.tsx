import TextField from "./TextField";
import useAutocomplete from "./autocomplete/useAutocomplete";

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
  const { query, results, isLoading, handleInputChange } = useAutocomplete({
    fetchFn,
  });

  return (
    <>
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
      {isLoading && <p>Loading...</p>}
      {results.map((r) => (
        <p key={r.id}>{r.label}</p>
      ))}
    </>
  );
}

export default Autocomplete;
