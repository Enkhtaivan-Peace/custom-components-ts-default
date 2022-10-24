import { useState, useCallback, SetStateAction } from "react";

export function useCallbackRef() {
  const [ref, setRef] = useState(null);
  const fn = useCallback((node: any) => {
    setRef(node);
  }, []);

  return [ref, fn];
}
