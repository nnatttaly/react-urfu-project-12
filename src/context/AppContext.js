import { createContext, useContext } from "react";

const AppContext = createContext(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("Отсутствует провайдер AppContext");
  return context;
}

export default AppContext;
