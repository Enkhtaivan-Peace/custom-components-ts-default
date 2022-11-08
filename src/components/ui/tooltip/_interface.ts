export interface ITooltip {
  text: string;
  top?: boolean;
  left?: boolean;
  bottom?: boolean;
  right?: boolean;
  tipView?: JSX.Element;
  tipText?: string;
}
