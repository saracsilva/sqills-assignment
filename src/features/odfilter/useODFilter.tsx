import { useState } from "react";
import type { Station } from "../../data/stations";

function useODFilter() {
  const [origin, setOrigin] = useState<Station[]>([]);
  const [destination, setDestination] = useState<Station[]>([]);
  const [errors, setErrors] = useState({ origin: "", destination: "" });
  const [payload, setPayload] = useState<{
    origin: Station[];
    destination: Station[];
  } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const clearErrors = () => {
    setErrors({ origin: "", destination: "" });
    setPayload(null);
    setSubmitted(false);
  };

  const validate = (
    currentOrigin: Station[],
    currentDestination: Station[],
  ) => {
    const newErrors = { origin: "", destination: "" };

    if (currentOrigin.length === 0) newErrors.origin = "Origin is required";
    if (currentDestination.length === 0)
      newErrors.destination = "Destination is required";

    const overlap = currentOrigin.some((o) =>
      currentDestination.some((d) => d.id === o.id),
    );
    if (overlap) {
      newErrors.origin = "Origin and destination cannot be the same";
      newErrors.destination = "Origin and destination cannot be the same";
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const newErrors = validate(origin, destination);
    setErrors(newErrors);
    if (newErrors.origin || newErrors.destination) return;

    setPayload({ origin, destination });
    window.history.pushState(null, "", "/im_going_on_an_adventure");
  };

  return {
    origin,
    destination,
    errors,
    payload,
    clearErrors,
    setOrigin,
    setDestination,
    handleSubmit,
    submitted,
  };
}

export default useODFilter;
