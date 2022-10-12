import { IUi } from "../ui/_interfaces";
import uiStore from "../ui/uiStore";
export interface ILoadingState {
  isLoading: boolean;
  errorMessage?: string;
}
export interface ICommonsStore {
  loading: ILoadingState;
  ui: IUi;
}

const commonStore = {
  ui: uiStore,
};
export default commonStore;
