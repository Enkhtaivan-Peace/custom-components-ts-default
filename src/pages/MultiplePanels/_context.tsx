import React, { createContext, useState, useContext, FC } from "react";
import { IMultiplePanels } from "./_interface";
const MultiplePanelsContext = createContext<Partial<IMultiplePanels>>({});

const MultiplePanelsProvider: FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [panel1ActiveIndex, setPanel1ActiveIndex] = useState<number>(0);
  const [panel2ActiveIndex, setPanel2ActiveIndex] = useState<number>(0);
  const [panel3ActiveIndex, setPanel3ActiveIndex] = useState<number>(0);

  const [activeUsers, setActiveUsers] = useState<any>([]);
  const [users, setUsers] = useState<Array<any>>([]);
  const [query, setQuery] = useState<string>("");
  const [departments, setDepartments] = useState<Array<string>>([]);

  const [chosenItemId, setChosenItemId] = useState<number>(0);
  const updatePanel1ActiveIndex = (value: number) => {
    setPanel1ActiveIndex(value);
  };
  const updatePanel2ActiveIndex = (value: number) => {
    setPanel2ActiveIndex(value);
  };
  const updatePanel3ActiveIndex = (value: number) => {
    setPanel3ActiveIndex(value);
  };
  const updateActiveUsers = (value: any) => {
    setActiveUsers([...activeUsers, value]);
  };
  const emptyActiveUsers = () => {
    setActiveUsers([]);
  };
  const removeActiveUser = (id: string) => {
    const newActiveUsers = activeUsers.filter(
      (activeUser: any) => activeUser.id !== id
    );
    setActiveUsers(newActiveUsers);
  };
  const updateUsers = (values: Array<any>) => {
    setUsers(values);
  };
  const updateDepartments = (values: Array<string>) => {
    setDepartments(values);
  };
  const updateChosenItemId = (value: number) => {
    setChosenItemId(value);
  };
  const toggleUserIsWorking = (value: any) => {
    const newUserList = users.map((user) => {
      if (user.id === value.id) {
        const updatedUser = { ...user, isWorking: !user.isWorking };
        return updatedUser;
      }
      return user;
    });
    setUsers(newUserList);
  };

  const updateQuery = (value: string) => {
    setQuery(value);
  };
  return (
    <MultiplePanelsContext.Provider
      value={{
        panel1ActiveIndex,
        panel2ActiveIndex,
        panel3ActiveIndex,
        departments,
        users,
        activeUsers,
        chosenItemId,
        updateActiveUsers,
        removeActiveUser,
        emptyActiveUsers,
        updatePanel1ActiveIndex,
        updatePanel2ActiveIndex,
        updatePanel3ActiveIndex,
        updateUsers,
        toggleUserIsWorking,
        updateDepartments,
        updateChosenItemId,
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
