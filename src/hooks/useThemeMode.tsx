import { useColorScheme } from "@mui/material/styles";

function useThemeMode() {
  const { mode, setMode } = useColorScheme();

  const toggleMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  return { mode, toggleMode };
}

export default useThemeMode;
