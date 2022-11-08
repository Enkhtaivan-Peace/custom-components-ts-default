interface IToasterProps {
  title?: string | null;
  position?: string | null;
}
export interface IToasterStore {
  toasterType?: string | null;
  toasterProps?: IToasterProps;
}
export interface IToasterContext {
  isShowToast: boolean;
  toasterType: string | null;
  showToaster: (modalType: string, modalProps: any) => void;
  hideToaster: () => void;
  offToast: () => void;
  store: IToasterStore | undefined | any;
  changeStore: (value: any) => void;
}

export interface IToaster {
  children?: JSX.Element[] | JSX.Element;
}
