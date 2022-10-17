export interface ICHeckbox {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  inputname: string;
  onChange?: (e?: any) => void;
}
