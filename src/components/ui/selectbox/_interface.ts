import { type } from "os";

export type SelectOption = {
  label: string;
  value: string | number;
};
type MultipleSelectProps = {
  multiple: true;
  value: SelectOption[];
  onChange: (value: SelectOption[]) => void;
};

type SingleSelectProps = {
  multiple?: false;
  value?: SelectOption;
  onChange?: (value: SelectOption | undefined) => void;
};

export type SelectProps = {
  options: SelectOption[];
  inputName?: string;
  changeRdx?: any;
  defaultMonth?: number;
} & (SingleSelectProps | MultipleSelectProps);
