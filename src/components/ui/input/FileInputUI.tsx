import React, { useRef, useState, forwardRef } from "react";
import Input from "./Input";
import { IInput } from "./_interface";
import styled from "styled-components";

import {
  UIBackgroundColor,
  UIBorder,
  UIBorderColor,
  UIBorderRadius,
  UITextColor,
} from "../_uiStyle";
import Button from "../button/Button";
const FileInputWrapper = styled.div<IInput>`
  display: flex;
  align-items: center;
  padding: 0 10px;
  position: relative;
  width: auto;
  ${UITextColor}
  /* ${UIBorder} */
  /* ${UIBorderColor} */
  ${UIBorderRadius}
  input {
    width: 100%;
    border: none;
    opacity: 0;
    z-index: 10;
    cursor: pointer;
  }
  button {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    max-width: 100% !important;
    ${UIBackgroundColor}
  }
`;
interface IFileInput extends IInput {
  file?: any;
}
const FileInput = (props: IFileInput, ref: React.ForwardedRef<any>) => {
  console.log("  ref:  ", ref);
  return (
    <FileInputWrapper {...props}>
      <Input {...props} ref={ref} type="file" />
      {/* <input type="file" ref={ref} onInput={props.onChange} /> */}
      <Button text="File оруулах" primary />
    </FileInputWrapper>
  );
};

export default forwardRef(FileInput);
