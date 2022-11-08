import styled, { css } from "styled-components";
import { ITooltip } from "./_interface";
export const CheckTooltipPosition = css<ITooltip>`
  left: ${(props) => (props.left ? 0 : "auto")};
  top: ${(props) => (props.top ? 0 : "auto")};
  bottom: ${(props) => (props.bottom ? 0 : "auto")};
  right: ${(props) => (props.right ? 0 : "auto")};
  transform: ${(props) =>
    props.left
      ? "translateX(-100%)"
      : props.top
      ? "translate(-100%, -100%)"
      : props.right
      ? "translateX(100%)"
      : props.bottom
      ? "translate(-100%, 100%)"
      : "translateX(0)"};
`;
export const TooltipStyled = styled.div`
  position: relative;
  display: inline-block;
`;

interface ITiptext extends ITooltip {
  isHover?: boolean;
}
export const TipText = styled.span<ITiptext>`
  width: 120px;
  /* visibility: visible; */
  visibility: ${({ isHover }) => (isHover ? "visible" : "hidden")};
  position: absolute;
  ${CheckTooltipPosition}
  padding: 3px;
  background-color: grey;
  border-radius: 3px;
`;
