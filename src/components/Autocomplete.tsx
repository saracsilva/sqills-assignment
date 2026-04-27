import TextField from "./TextField";

interface AutocompleteProps {
  label?: string;
  id?: string;
  placeholder?: string;
  error?: string;
}

function Autocomplete({ label, id, placeholder, error }: AutocompleteProps) {
  return (
    <TextField
      id={id}
      label={label}
      placeholder={placeholder}
      error={!!error}
      helperText={error}
      slotProps={{
        htmlInput: {
          role: "combobox",
          "aria-autocomplete": "list",
        },
      }}
    />
  );
}

export default Autocomplete;
