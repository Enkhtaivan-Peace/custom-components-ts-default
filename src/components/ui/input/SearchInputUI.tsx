import { useInputText } from "common/ui/inputHooks";
import React, { useRef, useState, forwardRef } from "react";
import Input from "./Input";
import { IInput } from "./_interface";
import { GoSearch } from "react-icons/go";
import styled from "styled-components";
import {
  UIBorder,
  UIBorderColor,
  UIBorderRadius,
  UITextColor,
} from "../_uiStyle";
const SearchWrapper = styled.div<IInput>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  position: relative;
  background: #fff;
  width: ${({ fullWidth }) => (fullWidth ? "100%" : "max-content")};
  ${UITextColor}
  ${UIBorder}
  ${UIBorderColor}
  ${UIBorderRadius}
  input {
    width: 100%;
    border: none;
  }
  svg {
    cursor: pointer;
  }
`;
const SearchInputUI = (props: IInput) => {
  const {
    id,
    inputname,
    isError,
    defaultValue,
    placeholder,
    onChange,
    onClick,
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
    noBorder,
    fullWidth,
  } = props;
  const [inputVal, setInputVal] = useState<string | number | null>(
    defaultValue ? defaultValue : null
  );
  const ref = useRef() as React.MutableRefObject<HTMLInputElement>;
  const { inputTextValue: updatedVal } = useInputText(inputname, inputVal);
  const handleChange = (e: React.ChangeEvent<any>) => {
    onChange && onChange!(e.target.value);
    setInputVal(e.target.value);
  };

  const handleClick = () => {
    onClick && onClick();
    const value = ref.current.value;
    if (value === "") return;
    ref.current.value = "";
  };
  return (
    <SearchWrapper
      inputname={inputname}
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
      noBorder={noBorder}
      fullWidth={fullWidth}
    >
      <Input
        id={id}
        type="search"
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
      <GoSearch onClick={handleClick} />
    </SearchWrapper>
  );
};

export default SearchInputUI;
