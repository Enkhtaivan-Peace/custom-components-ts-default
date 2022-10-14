import styled from "styled-components";
import { UIBorderColor, UIBorderRadius, UITextColor } from "../_uiStyle";
import { IInput } from "./_interface";

export const InputStyled = styled.input<IInput>`
  ${UITextColor}
  border: 1px solid;
  ${UIBorderColor}
  ${UIBorderRadius}
  padding: var(--space-sm);
  &:hover {
  }
  &:focus {
    outline: none;
  }
`;
