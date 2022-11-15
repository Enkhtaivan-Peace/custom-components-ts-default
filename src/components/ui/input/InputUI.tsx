import { useInputText } from "common/ui/inputHooks";
import React, { useState, forwardRef } from "react";
import Input from "./Input";
import { IInput } from "./_interface";

const InputUI = (props: IInput, ref: React.ForwardedRef<HTMLInputElement>) => {
  const {
    inputname,
    isError,
    defaultValue,
    placeholder,
    onChange,
    primary,
    secondary,
    success,
    info,
    warning,
    danger,
    light,
    dark,
    disabled,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    xxxl,
  } = props;
  const [inputVal, setInputVal] = useState<string | number | null>(
    defaultValue ? defaultValue : null
  );
  // const ref = useRef() as React.MutableRefObject<HTMLInputElement>;
  const { inputTextValue: updatedVal } = useInputText(inputname, inputVal);

  const handleChange = (e: React.ChangeEvent<any>) => {
    onChange && onChange!(e.target.value);
    setInputVal(e.target.value);
  };
  return (
    <Input
      ref={ref}
      defaultValue={defaultValue}
      inputname={inputname}
      isError={isError}
      placeholder={placeholder}
      onChange={handleChange}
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

export default forwardRef(InputUI);
