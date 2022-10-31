/*** enums  ***/
export enum Variant {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  SUCCESS = "success",
  INFO = "info",
  WARNING = "warning",
  DANGER = "danger",
  DISABLED = "disabled",
}

export enum Size {
  XS = "xs",
  SM = "sm",
  MD = "dm",
  LG = "lg",
  XL = "xl",
  XXL = "xxl",
  XXXL = "xxxl",
}

/*** interfaces ***/
export interface IWeight {
  thin?: boolean;
  thinItalic?: boolean;
  regular?: boolean;
  medium?: boolean;
  fontLight?: boolean;
  fontExtraLight?: boolean;
  bold?: boolean;
  semiBold?: boolean;
  extraBold?: boolean;
}
export interface ISize {
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  xxl?: boolean;
  xxxl?: boolean;
}

export interface IText {
  text: string;
  italic?: boolean;
  variant?: Variant;
}

export interface IVariant {
  primary?: boolean;
  secondary?: boolean;
  success?: boolean;
  info?: boolean;
  warning?: boolean;
  danger?: boolean;
  light?: boolean;
  dark?: boolean;
  disabled?: boolean;
}
