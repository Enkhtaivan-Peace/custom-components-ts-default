import { IVariant } from "styles/styleTypes";

export interface IHam extends IVariant {
  width?: number;
  onClick?: () => void;
}
