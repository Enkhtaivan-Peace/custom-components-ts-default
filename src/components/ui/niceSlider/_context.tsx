import React, { createContext, useState, useContext, FC } from "react";
import { INiceSliderContext } from "./_interface";

const NSliderContext = createContext<Partial<INiceSliderContext>>({});

const NSliderProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [page, setPage] = useState<number>(0);
  const [xVal, setXval] = useState<number>(0);

  const updatePrevXval = (value: number) => {
    setXval((prev) => {
      if (prev === 0) {
        return prev;
      }
      return prev + value;
    });
  };
  const updateNextXval = (value: number) => {
    setXval((prev) => prev - value);
  };
  return (
    <NSliderContext.Provider
      value={{ page, xVal, updatePrevXval, updateNextXval }}
    >
      {children}
    </NSliderContext.Provider>
  );
};

const useNSliderCtx = () => useContext(NSliderContext);

export { NSliderContext, NSliderProvider, useNSliderCtx };
