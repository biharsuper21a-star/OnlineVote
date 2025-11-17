import { createContext, useState } from "react";

export const PollContext = createContext();

export default function PollProvider({ children }) {
  const [poll, setPoll] = useState(null);

  return (
    <PollContext.Provider value={{ poll, setPoll }}>
      {children}
    </PollContext.Provider>
  );
}
