import React from "react";

export interface IRadioBtn {
  label?: string;
  value?: string | number;
  inputname: string;
  defaultChecked?: boolean;
  defaultValue?: string;
  checked?: boolean;
  onChange?: (e?: React.ChangeEvent<HTMLInputElement> | any) => void;
}
