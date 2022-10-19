import { IVariant } from "styles/styleTypes";

export interface IFieldset extends IVariant {
  title: string;
  children: React.ReactNode;
}
