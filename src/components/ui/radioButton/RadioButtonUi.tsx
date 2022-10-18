import { useRadioBox } from "common/ui/radioboxHooks";
import React, { useState, useRef, useCallback } from "react";
import RadioButton from "./RadioButton";
import { IRadioBtn } from "./_interface";

const RadioButtonUi = (props: IRadioBtn) => {
  const [, updateState] = useState<any>();
  const ref = useRef() as React.MutableRefObject<any>;
  const [radioVal, setRadioVal] = useState<number | string | null>(null);

  const {} = useRadioBox(props.inputname, radioVal);

  const forceUpdate = useCallback(() => {
    updateState({});
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setRadioVal(e.currentTarget.value);
    forceUpdate();
  };
  console.log("radioVal: ===> ", radioVal);

  return (
    <RadioButton
      label={props.label}
      ref={ref}
      inputname={props.inputname}
      onChange={handleChange}
      defaultChecked={props.checked!}
      value={radioVal!}
    />
  );
};

export default RadioButtonUi;
