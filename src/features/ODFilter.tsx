import AutoComplete from "../components/Autocomplete";
import Button from "../components/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { fetchStations } from "../services/stationServices";
import useODFilter from "./odfilter/useODFilter";
import EmptyState from "../components/EmptyState";
import TrainIcon from "@mui/icons-material/Train";

function ODFilter() {
  const {
    errors,
    payload,
    clearErrors,
    setOrigin,
    setDestination,
    handleSubmit,
    submitted,
  } = useODFilter();

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ p: 2, alignItems: "center" }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ md: 4, xs: 8 }}
        >
          <AutoComplete
            label="Origin"
            id="origin-input"
            fetchFn={fetchStations}
            onChange={(selected) => {
              setOrigin(selected);
              clearErrors();
            }}
            error={errors.origin}
            multiple
            clearable
          />
          <AutoComplete
            label="Destination"
            id="destination-input"
            fetchFn={fetchStations}
            onChange={(selected) => {
              setDestination(selected);
              clearErrors();
            }}
            error={errors.destination}
            multiple
            clearable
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

      {submitted && (
        <Box sx={{ my: 12 }}>
          <EmptyState
            icon={<TrainIcon fontSize="inherit" />}
            title="No trains found"
            description="We couldn't find any trains for this route. Try adjusting your search."
          />
        </Box>
      )}
      {payload && (
        <Box
          sx={{
            mt: 2,
            p: 2,
            backgroundColor: "background.paper",
            borderRadius: 1,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <pre>{JSON.stringify(payload, null, 2)}</pre>
        </Box>
      )}
    </>
  );
}

export default ODFilter;
