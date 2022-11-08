import React, { createContext, useState, useContext, FC } from "react";
import { IToasterContext, IToasterStore } from "./_interface";
import {
  CreateToaster,
  EditToaster,
  DeleteToaster,
  HiddenToaster,
} from "./toasters";

export enum TOASTER_POSITION {
  TOP = "top",
  BOTTOM = "bottom",
  LEFT = "left",
  RIGHT = "right",
}
export const TOASTER_TYPES = {
  CREATE_TOASTER: "CREATE_TOASTER",
  DELETE_TOASTER: "DELETE_TOASTER",
  UPDATE_TOASTER: "UPDATE_TOASTER",
  HIDDEN_TOASTER: "HIDDEN_TOASTER",
};

const TOASTER_COMPONENTS = {
  [TOASTER_TYPES.CREATE_TOASTER]: CreateToaster,
  [TOASTER_TYPES.UPDATE_TOASTER]: EditToaster,
  [TOASTER_TYPES.DELETE_TOASTER]: DeleteToaster,
  [TOASTER_TYPES.HIDDEN_TOASTER]: HiddenToaster,
};

const ToasterCtx = createContext<Partial<IToasterContext>>({});

const ToasterProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isShowToast, setIsShowToast] = useState<boolean>(false);
  const [store, setStore] = useState<IToasterStore>({});
  const { toasterType, toasterProps } = store;
  const offToast = () => {
    setIsShowToast(false);
  };
  const showToaster = (toasterType: string, toasterProps: any) => {
    setStore({
      ...store,
      toasterType,
      toasterProps,
    });
    setIsShowToast(true);
  };
  const hideToaster = () => {
    setIsShowToast(false);
    setStore({
      ...store,
      //   toasterType: null,
      // toasterProps: {},
    });
  };
  const changeStore = (value: any) => {
    setStore({
      ...store,
      [value]: value,
    });
  };

  const renderToasterComponent = () => {
    const ToasterComponent =
      TOASTER_COMPONENTS[toasterType ? toasterType : "HIDDEN_TOASTER"];
    return <ToasterComponent id="global-toaster" {...toasterProps} />;
  };
  return (
    <ToasterCtx.Provider
      value={{
        isShowToast,
        showToaster,
        hideToaster,
        toasterType,
        offToast,
        store,
        changeStore,
      }}
    >
      {renderToasterComponent()}
      {children}
    </ToasterCtx.Provider>
  );
};

const useToasterCtx = () => useContext(ToasterCtx);

export { ToasterCtx, ToasterProvider, useToasterCtx };
