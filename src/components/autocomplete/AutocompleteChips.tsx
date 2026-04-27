import Chip from "../Chip";
import Box from "@mui/material/Box";
import type { AutocompleteOption } from "@/types/autocomplete";

interface AutocompleteChipsProps<T extends AutocompleteOption> {
  selectedOptions: T[];
  handleRemove: (option: T) => void;
}

function AutocompleteChips<T extends AutocompleteOption>({
  selectedOptions,
  handleRemove,
}: AutocompleteChipsProps<T>) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
      {selectedOptions.map((option) => (
        <Chip
          key={option.id}
          label={option.label}
          onDelete={() => handleRemove(option)}
          onKeyDown={(e) => {
            if (e.key === "Backspace" || e.key === "Delete" || e.key === " ") {
              e.preventDefault();
              handleRemove(option);
            }
          }}
          size="small"
        />
      ))}
    </Box>
  );
}

export default AutocompleteChips;
