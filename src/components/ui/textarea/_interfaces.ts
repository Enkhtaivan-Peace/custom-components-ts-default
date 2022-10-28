import React from "react";
import { IVariant } from "styles/styleTypes";

export interface ITextarea extends IVariant {
  id?: number | string | undefined | any;
  name: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  rows?: number;
  onChange?: (e?: React.ChangeEvent) => void;
}
