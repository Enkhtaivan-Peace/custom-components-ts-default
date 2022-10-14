import { ISize, IVariant } from "styles/styleTypes";

export type SelectOption = {
  label: string;
  value: string | number;
};
export interface SingleSelectProps extends IVariant, ISize {
  inputName?: string;
  value?: SelectOption;
  onChange?: (value: SelectOption | undefined) => void;
  options: SelectOption[];
}
export interface MultipleSelectProps extends IVariant, ISize {
  inputName?: string;
  values?: SelectOption[];
  onChange?: (value: SelectOption[] | undefined) => void;
  options: SelectOption[];
}
