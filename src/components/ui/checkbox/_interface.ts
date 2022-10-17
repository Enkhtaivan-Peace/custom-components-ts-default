export interface ICHeckbox {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  inputname: string;
  fill?: boolean;
  switchbox?: boolean;
  onChange?: (e?: any) => void;
}
