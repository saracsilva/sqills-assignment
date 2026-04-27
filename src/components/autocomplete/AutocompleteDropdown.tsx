import Box from "@mui/material/Box";
import HighlightMatch from "./AutocompleteHighlightMatch";
import type { AutocompleteOption } from "@/types/autocomplete";

interface AutocompleteDropdownProps<T extends AutocompleteOption> {
  filteredResults: T[];
  isLoading: boolean;
  query: string;
  id: string;
  label: string;
  handleSelect: (option: T) => void;
  highlightedIndex: number;
}

function AutocompleteDropdown<T extends AutocompleteOption>({
  filteredResults,
  isLoading,
  query,
  id,
  label,
  handleSelect,
  highlightedIndex,
}: AutocompleteDropdownProps<T>) {
  return (
    <Box
      component="ul"
      id={id ? `${id}-listbox` : "autocomplete-listbox"}
      role="listbox"
      aria-label={label ? `${label} options` : "Options"}
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        zIndex: 1000,
        m: 0,
        p: 0,
        listStyle: "none",
        backgroundColor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
      }}
    >
      <span
        aria-live="polite"
        role="status"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        {isLoading
          ? "Loading..."
          : filteredResults.length === 0
            ? "No results found"
            : `${filteredResults.length} result${filteredResults.length > 1 ? "s" : ""} found`}
      </span>
      {isLoading ? (
        <li role="presentation">
          <span
            style={{
              display: "block",
              paddingBlock: "1rem",
              paddingInline: "0.75rem",
            }}
          >
            Loading...
          </span>
        </li>
      ) : filteredResults.length === 0 ? (
        <li role="presentation">
          <span
            style={{
              display: "block",
              paddingBlock: "1rem",
              paddingInline: "0.75rem",
            }}
          >
            No results found
          </span>
        </li>
      ) : (
        filteredResults.map((option, index) => (
          <li role="none" key={option.id}>
            <Box
              id={`${id}-option-${index}`}
              aria-selected={highlightedIndex === index}
              component="button"
              role="option"
              tabIndex={-1}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                handleSelect(option);
              }}
              sx={{
                width: "100%",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                p: "0.75rem",
                color: "text.primary",
                background:
                  highlightedIndex === index ? "action.hover" : "transparent",
                outline:
                  highlightedIndex === index
                    ? "2px solid var(--mui-palette-primary-main)"
                    : "none",
                "&:hover": {
                  backgroundColor: "action.hover",
                },
              }}
            >
              <HighlightMatch text={option.label} query={query} />
            </Box>
          </li>
        ))
      )}
    </Box>
  );
}

export default AutocompleteDropdown;
