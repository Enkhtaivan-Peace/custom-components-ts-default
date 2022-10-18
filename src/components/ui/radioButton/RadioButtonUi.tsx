import { useRadioBox } from "common/ui/radioboxHooks";
import React, { useState, useRef, useCallback, useEffect } from "react";
import RadioBtnV2 from "./RadioBtnV2";
import RadioButton from "./RadioButton";
import { IRadioBtn } from "./_interface";

// асуудал: сонгосон radioButton - ийг дахин сонгох үед component re-render хийгдэхгүй байна...
const RadioButtonUi = (props: IRadioBtn) => {
  const [, updateState] = useState<any>();
  const ref = useRef() as React.MutableRefObject<any>;

  const [radioVal, setRadioVal] = useState<number | string | null>(null);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [chosenId, setChosenId] = useState<number>(1);

  const {} = useRadioBox(props.inputname, radioVal);

  const forceUpdate = useCallback(() => {
    updateState({});
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setRadioVal(e.currentTarget.value);
    setIsChecked((prev) => !prev);
    setChosenId(props.id);
    forceUpdate();
  };

  console.log("radioVal: ===> ", radioVal);

  return (
    <RadioButton
      id={props.id}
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
