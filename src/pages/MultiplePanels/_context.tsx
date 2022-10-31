import React, { createContext, useState, useContext, FC } from "react";
import { IMultiplePanels } from "./_interface";
const MultiplePanelsContext = createContext<Partial<IMultiplePanels>>({});

const MultiplePanelsProvider: FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [users, setUsers] = useState<Array<any>>([]);
  const [query, setQuery] = useState<string>("");

  const updateActiveIndex = (value: number) => {
    setActiveIndex(value);
  };

  const updateUsers = (users: Array<any>) => {
    setUsers(users);
  };

  const updateQuery = (value: string) => {
    setQuery(value);
  };
  return (
    <MultiplePanelsContext.Provider
      value={{
        activeIndex,
        users,
        updateActiveIndex,
        updateUsers,
        query,
        updateQuery,
      }}
    >
      {children}
    </MultiplePanelsContext.Provider>
  );
};

const useMultiplePanelCtx = () => useContext(MultiplePanelsContext);

export { MultiplePanelsContext, MultiplePanelsProvider, useMultiplePanelCtx };
