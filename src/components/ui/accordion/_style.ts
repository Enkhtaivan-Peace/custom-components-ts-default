import styled, { css } from "styled-components";
import {
  UIBackgroundColor,
  UIBorder,
  UIBorderRadius,
  UIInputPadding,
  UITextColor,
} from "../_uiStyle";
export const AccordionStyled = styled.div<{
  expandedId?: number;
  accordionType?: string;
}>`
  width: 100%;
  button {
    width: 100% !important;
    max-width: 100% !important;
    border-radius: 0;
  }
`;
export const AccordionItemStyled = styled.div<{ expandedId?: number }>``;

export const AccordionPanel = styled.div<{ expanded?: boolean }>`
  height: ${({ expanded }) => (expanded ? 100 : 0)}px;
  opacity: ${({ expanded }) => (expanded ? 1 : 0)};
  transition: var(--transition);
`;
