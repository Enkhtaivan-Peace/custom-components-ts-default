import styled, { css } from "styled-components";
import { TextColor } from "styles/styledFunctions";
import { Variant } from "styles/styleTypes";
import { TextSize } from "./_styleds";
export const TitleCss = styled.h4<{
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  xxl?: boolean;
  xxxl?: boolean;
  italic?: boolean;
  variant?: Variant;
}>`
  ${TextSize}
  ${TextColor}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const TextCss = styled.p<{
  fontSize?: number;
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  xxl?: boolean;
  xxxl?: boolean;
  italic?: boolean;
  variant?: Variant;
}>`
  ${TextSize}
  ${TextColor}
  font-style: ${({ italic }) => (italic ? "italic" : "initial")};
`;

export const LabelCss = styled.label`
  ${TextColor}
`;
