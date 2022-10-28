import { ISize, IVariant } from "styles/styleTypes";

export interface IInput extends IVariant, ISize {
  id?: string;
  placeholder?: string;
  defaultValue?: string | number;
  inputname: string;
  isError?: boolean;
  type?: string;
  onChange?: (e?: any) => void;
  onClick?: (e?: any) => void;
  noBorder?: boolean;
}
