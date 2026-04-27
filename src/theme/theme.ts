import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data",
  },
  typography: {
    h1: { fontSize: "3rem" },
    h2: { fontSize: "2rem" },
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#1A6DB5", light: "#4D94D4", dark: "#0D4A80" },
        secondary: { main: "#38BEC9", light: "#6DD4DC", dark: "#1A9AA6" },
        background: { default: "#F5F9FF", paper: "#EAF3FB" },
        text: { primary: "#0A1628", secondary: "#4A6380" },
      },
    },
    dark: {
      palette: {
        primary: { main: "#1A6DB5", light: "#7DB8E8", dark: "#1A6DB5" },
        secondary: { main: "#38BEC9", light: "#6DD4DC", dark: "#1A9AA6" },
        background: { default: "#080F1A", paper: "#101D2E" },
        text: { primary: "#E8F3FF", secondary: "#7AAED4" },
      },
    },
  },
  spacing: 4,
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderWidth: 3,
          },
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          "&:focus-visible": {
            outline: "3px solid var(--mui-palette-text-primary)",
            outlineOffset: 3,
            boxShadow: "none",
          },
        },
      },
    },
  },
});
