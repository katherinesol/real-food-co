// useLocalStorage - Custom hook to persist state

import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue = null) {
  const [state, setState] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? stored : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, state);
  }, [key, state]);

  return [state, setState];
}