import { createContext, useContext, useState } from "react";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState({
    process: "Residence permit application",
    city: "Darmstadt",
    scanned: { passport: false, certificate: false },
    answers: { funding: "", insurance: "" },
    expiry: "2027-06-30",
    confirmed: {},
    checked: {},
    sent: false,
  });

  const update = (changes) => setState((s) => ({ ...s, ...changes }));

  return (
    <AppStateContext.Provider value={{ state, update }}>
      {children}
    </AppStateContext.Provider>
  );
}

export const useAppState = () => useContext(AppStateContext);