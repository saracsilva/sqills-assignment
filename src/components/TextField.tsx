import MuiTextField, { TextFieldProps } from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";

type Props = Omit<TextFieldProps, "variant"> & {
  variant?: "outlined" | "filled";
};

function TextField({ variant = "outlined", ...props }: Props) {
  return (
    <FormControl fullWidth>
      <MuiTextField variant={variant} {...props} />
    </FormControl>
  );
}

export default TextField;
