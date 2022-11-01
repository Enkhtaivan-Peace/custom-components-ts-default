import styled, { css } from "styled-components";
import { TextColor } from "styles/styledFunctions";
import { ISize, IVariant, IWeight, Variant } from "styles/styleTypes";
import { UITextColor, UITextWeight } from "../_uiStyle";
import { TextSize } from "./_styleds";

interface IText extends ISize, IVariant, IWeight {
  variant?: Variant;
  italic?: boolean;
  fontSize?: number;
}
export const TitleCss = styled.h4<IText>`
  ${TextSize}
  ${UITextColor}
  ${UITextWeight}
  /* ${TextColor} */
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const TextCss = styled.p<IText>`
  ${TextSize}
  /* ${TextColor} */
  ${UITextColor}
  ${UITextWeight}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const LabelCss = styled.label<IText>`
  /* ${TextColor} */
  ${UITextColor}
  ${TextSize}
  ${UITextWeight}
`;
