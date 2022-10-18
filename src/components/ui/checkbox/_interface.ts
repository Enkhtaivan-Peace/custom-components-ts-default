export interface ICHeckbox {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  inputname: string;
  filled?: boolean;
  switchbox?: boolean;
  onChange?: (e?: any) => void;
}
