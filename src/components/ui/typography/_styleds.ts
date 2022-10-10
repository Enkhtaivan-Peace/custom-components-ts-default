import styled, { css } from "styled-components";

export const TextSize = css<{
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  xxl?: boolean;
  xxxl?: boolean;
  fontSize?: number;
}>`
  font-size: ${({ fontSize, xs, sm, md, lg, xl, xxl, xxxl }) => {
    if (xs) {
      return "var(--font-size-xs)";
    } else if (sm) {
      return "var(--font-size-sm)";
    } else if (md) {
      return "var(--font-size-default)";
    } else if (lg) {
      return "var(--font-size-lg)";
    } else if (xl) {
      return "var(--font-size-xl)";
    } else if (xxl) {
      return "var(--font-size-xxl)";
    } else if (xxxl) {
      return "var(--font-size-xxxl)";
    } else if (fontSize) {
      return `${fontSize}px`;
    } else {
      return "var(--font-size-default)";
    }
  }};
`;
