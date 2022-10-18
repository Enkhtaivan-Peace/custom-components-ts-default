import { useInputText } from "common/ui/inputHooks";
import React, { useRef, useState } from "react";
import Input from "./Input";
import { IInput } from "./_interface";

const InputUI = (props: IInput) => {
  const {
    inputname,
    defaultValue,
    placeholder,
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
  const ref = useRef() as React.MutableRefObject<HTMLInputElement>;
  const { inputTextValue: updatedVal } = useInputText(inputname, inputVal);
  return (
    <Input
      ref={ref}
      defaultValue={defaultValue}
      inputname={inputname}
      placeholder={placeholder}
      onChange={(e: React.ChangeEvent<any>) => setInputVal(e.target.value)}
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

export default InputUI;
