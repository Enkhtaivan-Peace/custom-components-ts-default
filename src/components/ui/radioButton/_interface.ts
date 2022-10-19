import React from "react";

export interface IRadioBtn {
  id: number;
  label?: string;
  column?: boolean;
  radioOption?: any;
  value?: string | number;
  inputname: string;
  disabled?: boolean;
  defaultChecked?: boolean;
  defaultValue?: string | number | null;
  checked?: boolean;
  chosenId?: number;
  onChange?: (e?: React.ChangeEvent<HTMLInputElement> | any) => void;
}
