import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import ThemeSwitch from "../features/ThemeSwitch";
import Container from "@mui/material/Container";

function Header() {
  return (
    <AppBar position="static" elevation={0}>
      <Container maxWidth="xl">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Journey Search
          </Typography>
          <ThemeSwitch />
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
