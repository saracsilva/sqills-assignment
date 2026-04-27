import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Header from "./layout/Header";
import ODFilter from "./features/ODFilter";

export default function App() {
  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ width: "100%" }}>
        <Box component="main" sx={{ my: 4 }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{ fontWeight: 500, my: 12 }}
          >
            Start your adventure
          </Typography>
          <ODFilter />
        </Box>
      </Container>
    </>
  );
}
