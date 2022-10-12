import React, { createContext, useState, useContext, FC } from "react";
import { IGlobalContext, IGlobalContextProps } from "./_interface";

const GlobalContext = createContext<Partial<IGlobalContext>>({});

const GlobalContextProvider: FC<IGlobalContextProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  return (
    <GlobalContext.Provider value={{ isSidebarOpen }}>
      {children}
    </GlobalContext.Provider>
  );
};

const useGlobalContext = () => useContext(GlobalContext);

export { GlobalContext, GlobalContextProvider, useGlobalContext };
