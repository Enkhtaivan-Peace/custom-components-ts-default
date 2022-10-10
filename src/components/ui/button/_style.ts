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
import { Variant } from "styles/styleTypes";

export const ButtonCss = styled.button`
  position: relative;
  max-width: 600px;
  padding: var(--space-sm) var(--space-md);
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
  ${BgColor}
  ${BtnTextColor}
  ${FontSize}
  border: none;
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  transition: background var(--transition) ease;
  &:hover {
    ${BgBtnHoverColor}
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
}>`
  color: ${({ color }) => (color ? color : "initial")};
  ${FontSize}
  border: none;
  border-radius: 200px;
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: none;
  &:focus {
    outline: none;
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
  ${TextColor}
  ${Border}
  ${BorderColor}
  ${FontSize}
  cursor: ${({ variant }) => variant === "disabled" && "no-drop"};
  background: transparent;
  &:focus {
    outline: none;
  }
`;
