import styled, { css } from "styled-components";
import { TextColor } from "styles/styledFunctions";
import { ISize, IVariant, Variant } from "styles/styleTypes";
import { UITextColor } from "../_uiStyle";
import { TextSize } from "./_styleds";

interface IText extends ISize, IVariant {
  variant?: Variant;
  italic?: boolean;
  fontSize?: number;
}
export const TitleCss = styled.h4<IText>`
  ${TextSize}
  ${UITextColor}
  /* ${TextColor} */
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const TextCss = styled.p<IText>`
  ${TextSize}
  /* ${TextColor} */
  ${UITextColor}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const LabelCss = styled.label<IText>`
  /* ${TextColor} */
  ${UITextColor}
  ${TextSize}
`;
