export type SelectOption = {
  label: string;
  value: string | number;
};
export type SingleSelectProps = {
  inputName?: string;
  value?: SelectOption;
  onChange?: (value: SelectOption | undefined) => void;
  options: SelectOption[];
};
export type MultipleSelectProps = {
  inputName?: string;
  values?: SelectOption[];
  onChange?: (value: SelectOption[] | undefined) => void;
  options: SelectOption[];
};
