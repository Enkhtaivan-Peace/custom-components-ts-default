import React from "react";

export interface IRadioBtn {
  id: number;
  label?: string;
  value?: string | number;
  inputname: string;
  disabled?: boolean;
  defaultChecked?: boolean;
  defaultValue?: string;
  checked?: boolean;
  chosenId?: number;
  onChange?: (e?: React.ChangeEvent<HTMLInputElement> | any) => void;
}
