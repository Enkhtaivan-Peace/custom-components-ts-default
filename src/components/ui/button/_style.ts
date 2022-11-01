import styled, { css } from "styled-components";
import {
  BgColor,
  BgBtnHoverColor,
  FontSize,
  TextColor,
  Border,
  BorderColor,
  BorderType,
} from "styles/styledFunctions";
import { Variant, IVariant, ISize } from "styles/styleTypes";
import {
  UIBackgroundColor,
  UIBorderColor,
  UITextColor,
  ButtonHoverColor,
  UIButtonPadding,
} from "../_uiStyle";

interface IButtoncss extends IVariant, ISize {}
export const ButtonCss = styled.button<IButtoncss>`
  position: relative;
  max-width: 600px;
  border: 2px solid;
  border-radius: 3px;
  cursor: pointer;
`;

export const BtnTextColor = css<{
  variant?: string;
}>`
  color: ${(props: any) => {
    switch (props.variant) {
      case Variant.PRIMARY:
        return "#f1f1f1";
      case Variant.SECONDARY:
        return "#f1f1f1";
      case Variant.SUCCESS:
        return "#f1f1f1";
      case Variant.INFO:
        return "#f1f1f1";
      case Variant.WARNING:
        return "green";
      case Variant.DANGER:
        return "#f1f1f1";
      case Variant.DISABLED:
        return "grey";
      default:
        return "#f1f1f1";
    }
  }};
`;

export const BgBtnCss = styled(ButtonCss)<{
  variant?: string;
}>`
  /* ${BgColor}
   */
  /* ${BtnTextColor} */
  /* ${UITextColor} */
  color: #fff;
  ${UIBackgroundColor}
  ${UIButtonPadding}
  ${FontSize}
  border: none;
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  transition: background var(--transition) ease;
  &:hover {
    ${ButtonHoverColor}
  }
`;

export const ElegantBtnCss = styled(ButtonCss)<{ type?: string }>`
  ${FontSize}
  ${TextColor}
  ${BorderColor}
  background: none;
  overflow: hidden;
  /* ${BorderColor} */
  &:before {
    background: grey;
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: -1;
    transition: all 0.6s ease;
    width: 100%;
    height: 0%;
    transform: translate(-50%, -50%) rotate(45deg);
  }
  &:hover:before {
    height: 500%;
  }
  &:hover {
    color: #fff;
  }
`;

export const TransparentBtn = styled(ButtonCss)<{
  variant?: string;
  disabled?: boolean;
}>`
  color: ${({ color }) => (color ? color : "initial")};
  ${FontSize}
  border: none;
  border-radius: 200px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  background: none;
  &:focus {
    outline: none;
  }

  svg {
    color: ${({ disabled }) => disabled && "grey"};
  }
`;

export const CleanButton = styled.button`
  border: none;
  background: none;
  outline: none;
  cursor: pointer;
`;

export const OutlineBtnCss = styled(ButtonCss)<{
  variant?: string;
  border?: BorderType;
  borderFull?: boolean;
}>`
  ${FontSize}
  ${Border}
  ${UITextColor}
  ${UIBackgroundColor}
  ${UIBorderColor}
  ${UIButtonPadding}
  /* ${BorderColor}
  ${TextColor} */
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: transparent;
  &:focus {
    outline: none;
  }
`;
