export interface IToasterContext {
  isShowToast: boolean;
  toasterType: string | null;
  showToaster: (modalType: string, modalProps: any) => void;
  hideToaster: () => void;
  offToast: () => void;
}

export interface IToasterStore {
  toasterType?: string | null;
  toasterProps?: any;
}

export interface IToaster {
  children?: JSX.Element[] | JSX.Element;
}
