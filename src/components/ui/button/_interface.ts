export interface IButton {
  isSubmit?: boolean;
  text?: string;
  variant?: string;
  outline?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface IIconButton {
  icon: any;
  color?: string;
}
