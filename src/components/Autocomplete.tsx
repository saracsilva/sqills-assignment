import TextField from "./TextField";
import useAutocomplete from "./autocomplete/useAutocomplete";
import HighlightMatch from "./autocomplete/AutocompleteHighlightMatch";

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
      <ul>
        {results &&
          results.map((r) => (
            <li role="none" key={r.id}>
              <HighlightMatch text={r.label} query={query} />
            </li>
          ))}
      </ul>
    </>
  );
}

export default Autocomplete;
