import { Box, Typography, Button } from "@mui/material";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

function EmptyState({
  icon,
  title = "Nothing here yet",
  description,
  action,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        m: 2,
        gap: 1.5,
        p: 6,
        color: "text.secondary",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      {icon && (
        <Box sx={{ fontSize: 64, opacity: 0.35, lineHeight: 1 }}>{icon}</Box>
      )}

      <Typography variant="h6" color="text.primary">
        {title}
      </Typography>

      {description && (
        <Typography variant="body2" sx={{ textAlign: "center", maxWidth: 320 }}>
          {description}
        </Typography>
      )}

      {action && (
        <Button variant="contained" sx={{ mt: 1 }} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </Box>
  );
}

export default EmptyState;
