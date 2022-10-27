import { ISize, IVariant } from "styles/styleTypes";

export interface IInput extends IVariant, ISize {
  placeholder?: string;
  defaultValue?: string | number;
  inputname: string;
  onChange?: (e?: any) => void;
}
