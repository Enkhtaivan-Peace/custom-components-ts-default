import { css } from "styled-components";
import { ButtonColor } from "components/ComponentsType";
import { Variant } from "./styleTypes";

/*** Spacing ***/
export interface IPadding {
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
}
export const Padding = css<{ padding?: IPadding }>`
  ${({ padding }) => {
    const finalPaddings: Array<string> = [];

    if (padding?.pt) finalPaddings.push(`padding-top: ${padding.pt}px;`);
    if (padding?.pb) finalPaddings.push(`padding-bottom: ${padding.pb}px;`);
    if (padding?.pl) finalPaddings.push(`padding-left: ${padding.pl}px;`);
    if (padding?.pr) finalPaddings.push(`padding-right: ${padding.pr}px;`);

    return finalPaddings;
  }};
`;

export interface IMargin {
  mt?: number;
  mb?: number;
  ml?: number;
  mr?: number;
}
export const Margin = css<{ margin?: IMargin }>`
  ${({ margin }) => {
    const finalMargins: Array<string> = [];

    if (margin?.mt) finalMargins.push(`margin-top: ${margin.mt}px;`);
    if (margin?.mb) finalMargins.push(`margin-bottom: ${margin.mb}px;`);
    if (margin?.ml) finalMargins.push(`margin-left: ${margin.ml}px;`);
    if (margin?.mr) finalMargins.push(`margin-right: ${margin.mr}px;`);

    return finalMargins;
  }};
`;

/*** Border style ***/
export interface BorderType {
  borderT?: boolean;
  borderB?: boolean;
  borderL?: boolean;
  borderR?: boolean;
}

export const Border = css<{ border?: BorderType; borderFull?: boolean }>`
  ${({ border, borderFull }) => {
    const finalBorders: Array<string> = [];
    if (borderFull) {
      finalBorders.push("border: 1px solid var(--border-grey);");
    } else {
      if (border?.borderT)
        finalBorders.push("border-top: 1px solid var(--border-grey);");
      if (border?.borderB)
        finalBorders.push("border-bottom: 1px solid var(--border-grey);");
      if (border?.borderL)
        finalBorders.push("border-left: 1px solid var(--border-grey);");
      if (border?.borderR)
        finalBorders.push("border-right: 1px solid var(--border-grey);");
    }
    return finalBorders;
  }};
`;

export const BorderColor = css<{ border?: BorderType; borderFull?: boolean }>`
  ${({ border, borderFull }) => {
    const finalBorders: Array<string> = [];
    if (borderFull) {
      finalBorders.push("border: 1px solid var(--border-grey);");
    } else {
      if (border?.borderT)
        finalBorders.push("border-top: 1px solid var(--border-grey);");
      if (border?.borderB)
        finalBorders.push("border-bottom: 1px solid var(--border-grey);");
      if (border?.borderL)
        finalBorders.push("border-left: 1px solid var(--border-grey);");
      if (border?.borderR)
        finalBorders.push("border-right: 1px solid var(--border-grey);");
    }
    return finalBorders;
  }};
`;

export const BorderRadius = css<{
  borderRadius?: number;
}>`
  border-radius: ${({ borderRadius }) => {
    return `${borderRadius ? borderRadius : 4}px`;
  }};
`;
/*** Background ***/
export const Background = css<{ variant?: string }>`
  background-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.DANGER:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;
/*** Text ***/
export const TextColor = css<{ variant?: string }>`
  color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.DANGER:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BgColor = css<{ variant?: string }>`
  background-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "palevioletred";
      case Variant.SECONDARY:
        return "tomato";
      case Variant.SUCCESS:
        return "green";
      case Variant.INFO:
        return "blue";
      case Variant.WARNING:
        return "yellow";
      case Variant.WARNING:
        return "red";
      case Variant.DISABLED:
        return "#f1f1f1";
      default:
        return "grey";
    }
  }};
`;

export const BgBtnHoverColor = css<{ variant?: string }>`
  background-color: ${(props) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "#e59ab3";
      case Variant.SECONDARY:
        return "#ff7d66";
      case Variant.SUCCESS:
        return " #00b300";
      case Variant.INFO:
        return "#4d4dff";
      case Variant.WARNING:
        return "#ffff99";
      case Variant.DANGER:
        return "#ff8080";
      case Variant.DISABLED:
        return "none";
      default:
        return "#fff";
    }
  }};
`;

export const BoxShadow = css<{ shadow?: boolean }>`
  box-shadow: ${({ shadow }) =>
    shadow ? "0 4px 4px 0 rgb(0 0 0 / 25%)" : "none"};
`;

export const FontSize = css`
  font-size: var(--font-size-default);
`;
