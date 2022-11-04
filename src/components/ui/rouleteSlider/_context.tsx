import React, { createContext, useState, useContext, FC } from "react";
import { IRouleSliderContext } from "./_interface";

const RSliderCtx = createContext<Partial<IRouleSliderContext>>({});

const RSliderProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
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
    <RSliderCtx.Provider value={{ xVal, updatePrevXval, updateNextXval }}>
      {children}
    </RSliderCtx.Provider>
  );
};

const useRSliderCtx = () => useContext(RSliderCtx);

export { RSliderCtx, RSliderProvider, useRSliderCtx };
