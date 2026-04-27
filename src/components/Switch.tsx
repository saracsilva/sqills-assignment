import MuiSwitch, { SwitchProps as MuiSwitchProps } from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";

type CustomSwitchProps = MuiSwitchProps & {
  label?: string;
};

function Switch({ label, ...props }: CustomSwitchProps) {
  if (label) {
    return (
      <FormControlLabel control={<MuiSwitch {...props} />} label={label} />
    );
  }

  return <MuiSwitch {...props} />;
}

export default Switch;
