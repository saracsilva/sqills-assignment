import MuiChip, { ChipProps } from "@mui/material/Chip";

function Chip({ label, onDelete, ...props }: ChipProps) {
  return <MuiChip label={label} onDelete={onDelete} {...props} />;
}

export default Chip;
