import React from "react";
export interface IModalProviderProps {
  children: React.ReactNode;
}

export interface IModalStore {
  modalType?: string | null;
  modalProps?: any;
}

export interface IModalContext {
  isShow: boolean;
  store?: IModalStore | {};
  showModal?: (type: string, modalProps: any) => void | any;
  hideModal?: () => void | any;
}

export interface IModalReturn extends IModalContext {}
