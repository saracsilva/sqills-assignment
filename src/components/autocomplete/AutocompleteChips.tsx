import Chip from "../Chip";
import Box from "@mui/material/Box";
import type { AutocompleteOption } from "@/types/autocomplete";

interface AutocompleteChipsProps<T extends AutocompleteOption> {
  selectedOptions: T[];
}

function AutocompleteChips<T extends AutocompleteOption>({
  selectedOptions,
}: AutocompleteChipsProps<T>) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
      {selectedOptions.map((option) => (
        <Chip key={option.id} label={option.label} size="small" />
      ))}
    </Box>
  );
}

export default AutocompleteChips;
