import styled, { css } from "styled-components";
import { ISize } from "styles/styleTypes";
interface ITextSize extends ISize {
  fontSize?: number;
}
export const TextSize = css<ITextSize>`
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
