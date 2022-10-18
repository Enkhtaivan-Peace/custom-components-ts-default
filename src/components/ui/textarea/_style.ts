import styled from "styled-components";
import { IVariant } from "styles/styleTypes";
import { UIBorderColor, UIBorderRadius, UITextColor } from "../_uiStyle";
interface ITextareaCss extends IVariant {}
export const TextareaStyled = styled.textarea<ITextareaCss>`
  width: -webkit-fill-available;
  ${UITextColor}
  ${UIBorderColor}
  ${UIBorderRadius}
  border: 1px solid;
  &:focus {
    outline: none;
  }
`;
