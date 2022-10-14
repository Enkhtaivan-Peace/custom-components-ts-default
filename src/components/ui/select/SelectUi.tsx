import React, { FC, useState, useEffect } from "react";
import { useSelectBox } from "common/ui/selectBoxHooks";
import Select from "./Select";
import SelectMulti from "./SelectMulti";
import { SelectOption } from "./_interface";
interface ISelect {
  inputName: string;
  options: SelectOption[];
  multiple?: boolean;
  setValue?: (inputName: any, selectedVal: any) => void;
  value?: SelectOption;
  values?: any;
}
export const SelectUi: FC<ISelect> = ({
  options,
  multiple,
  inputName,
  setValue,
  value,
  values,
}) => {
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
    />
  );
};
