import { useEffect, useReducer } from "react";

import { loadPersistedState, persistState } from "../../backend/storageService.js";
import { appReducer, initialState } from "../store/appStore.js";

export function usePersistentAppState() {
  const [state, dispatch] = useReducer(appReducer, initialState, loadPersistedState);

  useEffect(() => {
    persistState(state);
  }, [state]);

  return { state, dispatch };
}
