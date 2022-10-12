import React, { forwardRef } from "react";
import { InputStyled } from "./_style";
import { IInput } from "./_interface";
const Input = (
  { inputname, placeholder, value, onChange }: IInput,
  ref: React.ForwardedRef<any>
): JSX.Element => {
  return (
    <InputStyled
      ref={ref}
      inputname={inputname}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default forwardRef(Input);
