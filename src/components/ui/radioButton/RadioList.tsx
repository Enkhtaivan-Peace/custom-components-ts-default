import React, { useState, useEffect } from "react";
import RadioUiV2 from "./RadioUiV2";
import { IRadioBtn } from "./_interface";
import { RList } from "./_style";
interface IRadioList {
  defaultValue?: number;
  column?: boolean;
  inputname: string;
  radioOptions: any;
  label?: string;
  disabled?: boolean;
}
const RadioList = (props: IRadioList) => {
  const { defaultValue, column, inputname, label, disabled } = props;
  const [activeId, setActiveId] = useState<number | number | null>(
    defaultValue ? defaultValue : null
  );
  console.log("active radio: ", activeId);
  console.log("inputname", props.inputname);
  return (
    <RList column={column}>
      {props.radioOptions.map((radio: any, idx: number) => (
        <RadioUiV2
          key={"radio-" + idx}
          id={idx}
          item={radio}
          activeId={activeId!}
          inputname={inputname}
          label={label}
          disabled={disabled}
          onClick={() => setActiveId(idx)}
        />
      ))}
    </RList>
  );
};

export default React.memo(RadioList);
