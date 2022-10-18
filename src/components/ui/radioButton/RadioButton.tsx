import React, { forwardRef, useCallback, useEffect, useState } from "react";
import { IRadioBtn } from "./_interface";
import { RadioStyled, RadioLabel } from "./_style";
const RadioButton = (
  props: IRadioBtn,
  ref: React.ForwardedRef<HTMLInputElement>
) => {
  const [, updateState] = useState<any>();
  const { label, inputname, onChange, defaultChecked } = props;
  const forceUpdate = useCallback(() => {
    updateState({});
  }, []);
  useEffect(() => {
    forceUpdate();
  }, [defaultChecked]);

  console.log("checked==================", defaultChecked);
  return (
    <RadioLabel>
      <RadioStyled
        ref={ref}
        type="radio"
        value={label}
        name={inputname}
        onChange={onChange}
        defaultChecked={defaultChecked}
      />
      {label && label}
    </RadioLabel>
  );
};

export default forwardRef(RadioButton);
