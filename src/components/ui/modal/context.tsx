import React, { createContext, useState, useContext, FC } from "react";
import { CreateModal, DeleteModal, UpdateModal } from "./modals";
import {
  IModalContext,
  IModalProviderProps,
  IModalStore,
  IModalReturn,
} from "./_types";

export const MODAL_TYPES = {
  CREATE_MODAL: "CREATE_MODAL",
  DELETE_MODAL: "DELETE_MODAL",
  UPDATE_MODAL: "UPDATE_MODAL",
};
const MODAL_COMPONENTS = {
  [MODAL_TYPES.CREATE_MODAL]: CreateModal,
  [MODAL_TYPES.DELETE_MODAL]: DeleteModal,
  [MODAL_TYPES.UPDATE_MODAL]: UpdateModal,
};

const initial: IModalContext = {
  isShow: false,
  store: {},
};

const GlobalModalContext = createContext<Partial<IModalContext>>({});

const GlobalModalProvider: FC<IModalProviderProps> = ({ children }) => {
  const [isShow, setIsShow] = useState<boolean>(false);
  const [store, setStore] = useState<IModalStore>({});
  const { modalType, modalProps } = store;

  const showModal = (modalType: string, modalProps: any): void => {
    setStore({
      ...store,
      modalType,
      modalProps,
    });
  };

  const hideModal = () => {
    setStore({
      ...store,
      modalType: null,
      modalProps: {},
    });
  };

  const renderComponent = () => {
    if (modalType) {
      const ModalComponent = MODAL_COMPONENTS[modalType];
      return <ModalComponent id="global-modal" {...modalProps} />;
    }
    return null;
  };

  return (
    <GlobalModalContext.Provider
      value={{
        isShow,
        store,
        showModal,
        hideModal,
      }}
    >
      {renderComponent()}
      {children}
    </GlobalModalContext.Provider>
  );
};

const useGlobalModalContext = () => useContext(GlobalModalContext);

export { GlobalModalContext, GlobalModalProvider, useGlobalModalContext };
