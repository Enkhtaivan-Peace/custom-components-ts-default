import { css } from "styled-components";
import { ButtonColor } from "components/ComponentsType";
/**
 * 상속시킬 스타일(css) 정의 파일
 */

export const TextColor = css<{
  primary?: boolean;
  positive?: boolean;
  negative?: boolean;
  dark?: boolean;
  white?: boolean;
  error?: boolean;
}>`
  color: ${({ theme, primary, positive, negative, dark, error, white }) => {
    if (primary) return theme.colors.primary;
    if (positive) return theme.colors.positive;
    if (negative) return theme.colors.negative;
    if (dark) return theme.colors.dark;
    if (white) return theme.colors.bgWhite;
    if (error) return theme.colors.error;
    return theme.colors.fontPrimary;
  }};
`;

// 일반 text font 사이즈
export const TextSize = css<{
  size?: string;
}>`
  font-size: ${(props) => {
    switch (props.size) {
      case "sm":
        return props.theme.fontSize.text.sm;
      case "md":
        return props.theme.fontSize.text.md;
      case "lg":
        return props.theme.fontSize.text.lg;
      default:
        return props.theme.fontSize.default;
    }
  }};
`;

// 타이틀 font  사이즈
export const TitleSize = css<{
  size?: string;
}>`
  font-size: ${(props) => {
    switch (props.size) {
      case "xsm":
        return props.theme.fontSize.title.xsm;
      case "sm":
        return props.theme.fontSize.title.sm;
      case "md":
        return props.theme.fontSize.title.md;
      case "lg":
        return props.theme.fontSize.title.lg;
      case "xl":
        return props.theme.fontSize.title.xl;
      default:
        return props.theme.fontSize.default;
    }
  }};
`;

export enum FontWeightType {
  THIN = "thin",
  LIGHT = "light",
  Medium = "medium",
  Regular = "regular",
  ExBold = "exbold",
}
// 폰트 두께
export const FontWeight = css<{
  light?: boolean;
  thin?: boolean;
  bold?: boolean;
  exBold?: boolean;
  medium?: boolean;
  regular?: boolean;
}>`
  font-weight: ${(props) => {
    if (props?.light) return props.theme.fontWeight.light;
    if (props?.thin) return props.theme.fontWeight.thin;
    if (props?.regular) return props.theme.fontWeight.regular;
    if (props?.medium) return props.theme.fontWeight.medium;
    if (props?.exBold) return props.theme.fontWeight.exBold;
    return props.theme.fontWeight.bold;
  }};
  /* switch (props.weight) {
      case FontWeightType.THIN:
        return props.theme.fontWeight.thin;
      case FontWeightType.LIGHT:
        return props.theme.fontWeight.light;
      case FontWeightType.Medium:
        return props.theme.fontWeight.medium;
      case FontWeightType.Regular:
        return props.theme.fontWeight.regular;
      case FontWeightType.ExBold:
        return props.theme.fontWeight.exBold;
      default:
        return props.theme.fontWeight.bold;
    } */
`;

// 폰트 정렬
export const TextAlign = css<{ align?: string }>`
  text-align: ${(props) => {
    switch (props.align) {
      case "center":
        return "center";
      case "right":
        return "right";
      default:
        return "left";
    }
  }};
`;

// flex 교차축에서 items의 정렬 방법 설정
export const FlexAlighItem = css<{ flexAlign?: string }>`
  align-items: ${(props) => {
    switch (props.flexAlign) {
      case "start":
        return "flex-start";
      case "center":
        return "center";
      case "end":
        return "flex-end";
      case "strech":
        return "strech";
      default:
        return "center";
    }
  }};
`;

// flex items의 줄바꿈 설정
export const FlexWrap = css<{ flexWrap?: boolean }>`
  flex-wrap: ${(props) => (props.flexWrap === true ? "wrap" : "nowrap")};
`;

// flex 메인축 방향 정렬
export const FlexJustifyContent = css<{
  flexContent?: "start" | "center" | "end" | "between" | "around";
}>`
  justify-content: ${(props) => {
    switch (props.flexContent) {
      case "start":
        return "flex-start";
      case "center":
        return "center";
      case "end":
        return "flex-end";
      case "between":
        return "space-between";
      case "around":
        return "space-around";
      default:
        return "flex-start";
    }
  }};
`;

export enum Size {
  XS = "xs",
  XSM = "xsm",
  SM = "sm",
  XMD = "xmd",
  MD = "md",
  LMD = "lmd",
  LG = "lg",
  XL = "xl",
  XXL = "xxl",
}

// form 관련 넓이
export const WFrom = css<{ size: Size }>`
  width: ${(props) => {
    switch (props.size) {
      case "xs":
        return "56";
      case "xsm":
        return "75";
      case "sm":
        return "100";
      case "xmd":
        return "150";
      case "md":
        return "240";
      case "lmd":
        return "300";
      case "lg":
        return "500";
      case "xl":
        return "600";
      case "xxl":
        return "700";
    }
  }}px !important;
`;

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

export const BtnTextColor = css<{ color?: ButtonColor }>`
  color: ${(props) => {
    switch (props.color) {
      case ButtonColor.WHITE:
        return "var(--btn-dark)";
      case ButtonColor.DARK:
        return "#fff";
      case ButtonColor.NEGATIVE:
        return "var(--btn-dark)";
      case ButtonColor.WARNING:
        return "var(--btn-dark)";
      case ButtonColor.POSITIVE:
        return "#fff";
      case ButtonColor.NONE:
        return "#fff";
    }
  }};
`;

export const Background = css<{ bgColor?: string }>`
  background-color: ${({ bgColor }) => (bgColor ? bgColor : "transparent")};
`;
