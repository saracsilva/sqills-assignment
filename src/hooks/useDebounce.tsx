import { useRef } from "react";

function useDebounce(delay: number = 200) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounce = (fn: () => void) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(fn, delay);
  };

  return { debounce };
}

export default useDebounce;
