import { findSubstrings } from "@/utils/stringUtils";
import Box from "@mui/material/Box";

type Props = {
  text: string;
  query?: string;
};

function HighlightMatch({ text, query }: Props) {
  const matches = findSubstrings(text, query ?? "");

  if (matches.length === 0) return <span>{text}</span>;

  const parts = [];
  let lastIndex = 0;

  for (const { start, end } of matches) {
    if (start > lastIndex) {
      parts.push(<span key={lastIndex}>{text.slice(lastIndex, start)}</span>);
    }
    parts.push(
      <Box
        key={start}
        component="mark"
        sx={{
          backgroundColor: "transparent",
          fontWeight: 800,
          color: "inherit",
        }}
      >
        {text.slice(start, end)}
      </Box>,
    );
    lastIndex = end;
  }

  if (lastIndex < text.length) {
    parts.push(<span key={lastIndex}>{text.slice(lastIndex)}</span>);
  }

  return <span>{parts}</span>;
}

export default HighlightMatch;
