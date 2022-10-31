import styled from "styled-components";
import {
  UIBorderColor,
  UIBorderRadius,
  UIInputPadding,
  UITextColor,
} from "../_uiStyle";
import { IInput } from "./_interface";

export const InputStyled = styled.input<IInput>`
  width: 100%;
  ${UITextColor}
  border: 1px solid;
  ${UIBorderColor}
  ${UIBorderRadius}
  ${UIInputPadding}
  &:hover {
  }
  &:focus {
    outline: none;
  }
`;
