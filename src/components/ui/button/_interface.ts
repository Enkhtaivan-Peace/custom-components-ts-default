import { ISize, IVariant } from "styles/styleTypes";

export interface IButton extends IVariant, ISize {
  isSubmit?: boolean;
  text?: string;
  variant?: string;
  outline?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface IIconButton extends IButton {
  icon: any;
  color?: string;
}
