import React, { FC, useState, useEffect } from "react";
import { useSelectBox } from "common/ui/selectBoxHooks";
import Select from "./Select";
import SelectMulti from "./SelectMulti";
import { SelectOption } from "./_interface";
interface ISelect {
  options: SelectOption[];
  multiple?: boolean;
  inputName?: string;
  setValue?: (inputName: any, selectedVal: any) => void;
  defaultMonth?: number;
}
export const SelectUi: FC<ISelect> = ({
  options,
  multiple,
  inputName,
  setValue,
  defaultMonth,
}) => {
  const [select, setSelect] = useState<SelectOption | undefined>(options[0]);
  const [selectMulti, setSelectMulti] = useState<SelectOption[]>([options[0]]);
  // const { selectValue, changeValue } = useSelectBox(inputName!);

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
