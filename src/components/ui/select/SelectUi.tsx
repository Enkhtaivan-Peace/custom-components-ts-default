import React, { FC, useState, useEffect } from "react";
import { useSelectBox } from "common/ui/selectBoxHooks";
import Select from "./Select";
import SelectMulti from "./SelectMulti";
import { SelectOption } from "./_interface";
import { ISize, IVariant } from "styles/styleTypes";
interface ISelect extends IVariant, ISize {
  inputName: string;
  options: SelectOption[];
  multiple?: boolean;
  setValue?: (inputName: any, selectedVal: any) => void;
  value?: SelectOption;
  values?: any;
}
export const SelectUi: FC<ISelect> = (props) => {
  const {
    options,
    multiple,
    inputName,
    setValue,
    value,
    values,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    xxxl,
    primary,
    secondary,
    success,
    info,
    warning,
    danger,
    light,
    dark,
    disabled,
  } = props;
  const [select, setSelect] = useState<SelectOption | undefined>();
  const [selectMulti, setSelectMulti] = useState<SelectOption[]>([]);
  const { selectValue } = useSelectBox(
    inputName,
    multiple ? selectMulti : select
  );

  useEffect(() => {
    setSelect(value ? value : options[0]);
    setSelectMulti(values ? values : [options[0]]);
  }, []);

  if (multiple) {
    return (
      <SelectMulti
        inputName={inputName}
        options={options}
        values={selectMulti}
        onChange={(o) => setSelectMulti(o as any)}
        xs={xs}
        sm={sm}
        md={md}
        lg={lg}
        xl={xl}
        xxl={xxl}
        xxxl={xxxl}
        primary={primary}
        secondary={secondary}
        success={success}
        info={info}
        warning={warning}
        danger={danger}
        light={light}
        dark={dark}
        disabled={disabled}
      />
    );
  }
  return (
    <Select
      inputName={inputName}
      options={options}
      onChange={(o: React.SetStateAction<SelectOption | undefined>) =>
        setSelect(o)
      }
      value={select}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      xxxl={xxxl}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
      disabled={disabled}
    />
  );
};
