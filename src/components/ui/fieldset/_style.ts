import styled from "styled-components";
import {
  UIBorderColor,
  UIBorderRadius,
  UIInputPadding,
  UITextColor,
} from "../_uiStyle";
export const FieldsetStyled = styled.fieldset`
  border: 1px solid;
  ${UIBorderRadius}
  ${UIBorderColor}
  ${UIInputPadding}
`;
export const Legend = styled.legend`
  margin-left: 20px;
  ${UITextColor}
`;
