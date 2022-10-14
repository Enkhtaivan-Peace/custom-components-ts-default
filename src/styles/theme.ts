const fonts = {
  family: {
    bold: "NotoSansBold",
    semiBold: "NotoSansSemiBold",
    extraBold: "NotoSansExtraBold",
    light: "NotoSansLight",
    extraLight: "NotoSansExtraLight",
    medium: "NotoSansMedium",
    regular: "NotoSansRegular",
    thin: "NotoSansThin",
    thinItalic: "NotoSansThinItalic",
  },
  size: {
    text: {
      xs: "0.5rem", // 8px
      sm: "0.7rem", // 10px
      md: "0.85rem", // 12px
      lg: "1rem", // 14px
      xl: "1.14rem", // 16px
      xxl: "1.285rem", // 18px
    },
    fluid: {
      xs: "clamp(0.5rem, 0.35rem + 0.5vw, 0.75rem)", // min:8px max: 12px,
      sm: "clamp(0.5625rem, 0.375rem + 0.625vw, 0.875rem)", // min:9px max: 14px,
      default: "clamp(0.625rem, 0.4rem + 0.75vw, 1rem)", // min: 10px max:16px
      lg: "clamp(0.75rem, 0.525rem + 0.75vw, 1.125rem)", // min: 12px max:18px
      xl: "clamp(0.875rem, 0.65rem + 0.75vw, 1.25rem)", // min: 14px max:20px
      xxl: "clamp(1rem, 0.775rem + 0.75vw, 1.375rem)", // min: 16px max:22px
      xxxl: "clamp(1.125rem, 0.9rem + 0.75vw, 1.5rem)", // min: 18px max:24px
    },
  },
};

const color = {
  primary: "#0d6efd",
  secondary: "#6c757d",
  success: "#198754",
  info: "#0dcaf0",
  warning: "#ffc107",
  danger: "#dc3545",
  light: "#f8f9fa",
  dark: "#212529",
};

const hoverColor = {
  primary: "#9ac2fe",
  secondary: "#9299a0",
  success: "#28d785",
  info: "#55dbf6",
  warning: " #ffd966",
  danger: "#e87d88",
  light: "#a5b3c0",
  dark: "#66737f",
};

const spacing = {
  spaceXs: "clamp(0.125rem, 0.05rem + 0.25vw, 0.25rem)", // min: 2px max:4px
  spaceSm: "clamp(0.3125rem, 0.125rem + 0.625vw, 0.625rem)", // min: 5px max:10px
  spaceMd: "clamp(0.625rem, 0.25rem + 1.25vw, 1.25rem)", // min-10px max-20px
  spaceLg: "clamp(0.9375rem, 0.375rem + 1.875vw, 1.875rem)", // min-15px max-30px
  spaceXl: "clamp(1.25rem, 0.5rem + 2.5vw, 2.5rem)", // min-20px max-40px
  spaceXXL: "clamp(1.5625rem, 0.625rem + 3.125vw, 3.125rem)", // min-25px max-50px
  spaceXXXL: "clamp(1.875rem, 0.75rem + 3.75vw, 3.75rem)", // min-30px max-60px
  spaceOval: "clamp(1.875rem, 1.125rem + 2.5vw, 3.125rem)", // min30px max50px
};
interface IVariantColor {
  primary: string;
  secondary: string;
  success: string;
  info: string;
  warning: string;
  danger: string;
  light: string;
  dark: string;
}
export interface IDefaultTheme {
  fontFamily: any;
  fontSize: any;
  spacing: any;
  color: IVariantColor;
  hoverColor: IVariantColor;
}

const defaultTheme = {
  fontFamily: fonts.family,
  fontSize: fonts.size,
  spacing,
  color,
  hoverColor,
};
export const lightTheme = {
  ...defaultTheme,
};
