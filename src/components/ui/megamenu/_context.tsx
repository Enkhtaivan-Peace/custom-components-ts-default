import React, { createContext, useState, useContext, FC } from "react";
import { IMegaMenuContext, IPage } from "./_interface";
import sublinks from "./_data";
const MegaMenuContext = createContext<Partial<IMegaMenuContext>>({});

const MegaMenuProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState<boolean>(false);
  const [page, setPage] = useState<IPage | any>({ page: "", links: [] });
  const [location, setLocation] = useState<any>({});

  const updateActiveIndex = (value: number) => {
    setActiveIndex(value);
  };

  const openSidebar = () => {
    setIsSidebarOpen(true);
  };
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };
  const setClientRect = (text: string, coordinates: any) => {
    const page = sublinks.find((link) => link.page === text);
    setPage(page as IPage);
    setLocation(coordinates);
  };
  const openSubmenu = () => {
    setIsSubmenuOpen(true);
  };
  const closeSubmenu = () => {
    setIsSubmenuOpen(false);
  };
  const toggleSubmenu = () => {
    setIsSubmenuOpen((prev) => !prev);
  };
  return (
    <MegaMenuContext.Provider
      value={{
        isSidebarOpen,
        isSubmenuOpen,
        page,
        location,
        openSidebar,
        closeSidebar,
        openSubmenu,
        closeSubmenu,
        toggleSubmenu,
        setClientRect,
        activeIndex,
        updateActiveIndex,
      }}
    >
      {children}
    </MegaMenuContext.Provider>
  );
};

const useMegaMenuContext = () => useContext(MegaMenuContext);

export { MegaMenuContext, MegaMenuProvider, useMegaMenuContext };
