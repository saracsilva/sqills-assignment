import AutoComplete from "../components/Autocomplete";
import Button from "../components/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { fetchStations } from "../services/stationServices";

function ODFilter() {
  return (
    <Box component="form" sx={{ p: 2, alignItems: "center" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={{ md: 4, xs: 8 }}>
        <AutoComplete
          label="Origin"
          id="origin-input"
          fetchFn={fetchStations}
          multiple
        />
        <AutoComplete
          label="Destination"
          id="destination-input"
          fetchFn={fetchStations}
          multiple
        />
        <Button
          variant="contained"
          sx={{ minHeight: 56, alignSelf: "flex-start" }}
          type="submit"
        >
          Search
        </Button>
      </Stack>
    </Box>
  );
}

export default ODFilter;
