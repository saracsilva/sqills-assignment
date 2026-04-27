import useThemeMode from "../hooks/useThemeMode";
import Switch from "../components/Switch";

function ThemeSwitch() {
  const { mode, toggleMode } = useThemeMode();
  const modeLabel = mode === "dark" ? "Dark mode" : "Light mode";

  return (
    <Switch label={modeLabel} checked={mode === "dark"} onChange={toggleMode} />
  );
}

export default ThemeSwitch;
