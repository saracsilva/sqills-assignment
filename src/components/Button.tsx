import MuiButton, { ButtonProps as MuiButtonProps } from "@mui/material/Button";

function Button({ ...props }: MuiButtonProps) {
  return <MuiButton fullWidth {...props} />;
}

export default Button;
