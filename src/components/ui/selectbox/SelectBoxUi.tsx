import React, { useState } from "react";
import SelectBox from "./SelectBox";
import SelectMultiple from "./SelectMultiple";
import { SelectProps, SelectOption } from "./_interface";

const SelectBoxUi = (props: SelectProps) => {
  const { options, multiple } = props;
  const [select, setSelect] = useState<SelectOption | undefined>(options[0]);
  const [selectMultiple, setSelectMultiple] = useState<SelectOption[]>([
    options[0],
  ]);

  if (multiple)
    return (
      <SelectMultiple
        {...props}
        value={selectMultiple}
        onChange={(o: React.SetStateAction<SelectOption[]>) =>
          setSelectMultiple(o)
        }
      />
    );

  return (
    <SelectBox
      {...props}
      value={select}
      multiple={false}
      onChange={(o: React.SetStateAction<SelectOption | undefined>) =>
        setSelect(o)
      }
    />
  );
};

export default SelectBoxUi;
