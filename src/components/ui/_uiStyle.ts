import styled, { css } from "styled-components";
import { IVariant } from "styles/styleTypes";
import { ISize, IWeight } from "styles/styleTypes";

export const UITextColor = css<IVariant>`
  color: ${(props) =>
    props.primary
      ? "var(--color-primary)"
      : props.secondary
      ? "var(--color-secondary)"
      : props.success
      ? "var(--color-success)"
      : props.info
      ? "var(--color-info)"
      : props.warning
      ? "var(--color-warning)"
      : props.danger
      ? "var(--color-danger)"
      : props.light
      ? "var(--color-light)"
      : props.dark
      ? "var(--color-dark)"
      : props.disabled
      ? "grey"
      : "initial"};
`;

export const UITextWeight = css<IWeight>`
  font-family: ${(props) =>
    props.thin
      ? "var(--font-thin)"
      : props.thinItalic
      ? "var(--font-thin-italic)"
      : props.regular
      ? "var(--font-regular)"
      : props.medium
      ? "var(--font-medium)"
      : props.fontLight
      ? "var(--font-light)"
      : props.fontExtraLight
      ? "var(--font-extra-light)"
      : props.bold
      ? "var(--font-bold)"
      : props.semiBold
      ? "var(--font-semi-bold)"
      : props.extraBold
      ? "var(--font-extra-bold)"
      : "var(--font-regular)"};
`;

export const UIBackgroundColor = css<IVariant>`
  background-color: ${(props) =>
    props.primary
      ? "var(--color-primary)"
      : props.secondary
      ? "var(--color-secondary)"
      : props.success
      ? "var(--color-success)"
      : props.info
      ? "var(--color-info)"
      : props.warning
      ? "var(--color-warning)"
      : props.danger
      ? "var(--color-danger)"
      : props.light
      ? "var(--color-light)"
      : props.dark
      ? "var(--color-dark)"
      : props.disabled
      ? "grey"
      : "initial"};
`;

interface IUIBorder extends IVariant {
  noBorder?: boolean;
}
export const UIBorder = css<IUIBorder>`
  border: ${(props) => (props.noBorder ? "none" : "1px solid")};
`;
interface IUIBorderColor extends IVariant {
  isError?: boolean;
}
export const UIBorderColor = css<IUIBorderColor>`
  border-color: ${(props) =>
    props.isError
      ? "var(--color-danger)"
      : props.primary
      ? "var(--color-primary)"
      : props.secondary
      ? "var(--color-secondary)"
      : props.success
      ? "var(--color-success)"
      : props.info
      ? "var(--color-info)"
      : props.warning
      ? "var(--color-warning)"
      : props.danger
      ? "var(--color-danger)"
      : props.light
      ? "var(--color-light)"
      : props.dark
      ? "var(--color-dark)"
      : props.disabled
      ? "grey"
      : "initial"};
`;

export const ButtonHoverColor = css<IVariant>`
  background-color: ${(props) =>
    props.primary
      ? "var(--color-hover-primary)"
      : props.secondary
      ? "var(--color-hover-secondary)"
      : props.success
      ? "var(--color-hover-success)"
      : props.info
      ? "var(--color-hover-info)"
      : props.warning
      ? "var(--color-hover-warning)"
      : props.danger
      ? "var(--color-hover-danger)"
      : props.light
      ? "var(--color-hover-light)"
      : props.dark
      ? "var(--color-hover-dark)"
      : props.disabled
      ? "grey"
      : "initial"};
`;

export const UIBorderRadius = css`
  border-radius: 0.25em;
`;

export const UIInputPadding = css<ISize>`
  padding: ${(props) =>
    props.xs
      ? "var(--space-xs)"
      : props.sm
      ? "var(--space-sm)"
      : props.md
      ? "var(--space-md)"
      : props.lg
      ? "var(--space-lg)"
      : props.xl
      ? "var(--space-xl)"
      : props.xxl
      ? "var(--space-xxl)"
      : props.xxxl
      ? "var(--space-xxxl)"
      : "var(--space-sm)"};
`;

export const UIButtonPadding = css<ISize>`
  padding: ${(props) =>
    props.xs
      ? "var(--space-xs) var(--space-sm)"
      : props.sm
      ? "var(--space-xs) var(--space-sm)"
      : props.md
      ? "var(--space-sm) var(--space-md)"
      : props.lg
      ? "var(--space-md) var(--space-lg)"
      : props.xl
      ? "var(--space-lg) var(--space-xl)"
      : props.xxl
      ? "var(--space-xl) var(--space-xxl)"
      : props.xxxl
      ? "var(--space-xxl) var(--space-xxxl)"
      : "var(--space-sm) var(--space-md)"};
`;

export const ButtonPadding = {};
