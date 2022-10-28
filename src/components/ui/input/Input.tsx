import React, { forwardRef } from "react";
import { InputStyled } from "./_style";
import { IInput } from "./_interface";
const Input = (props: IInput, ref: React.ForwardedRef<any>): JSX.Element => {
  const {
    id,
    type,
    onChange,
    inputname,
    isError,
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

  return (
    <InputStyled
      aria-label={placeholder ? placeholder : "aria-label-text"}
      id={id}
      type={type}
      ref={ref}
      inputname={inputname}
      isError={isError}
      placeholder={placeholder}
      defaultValue={defaultValue}
      onChange={onChange}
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

export default forwardRef(Input);
