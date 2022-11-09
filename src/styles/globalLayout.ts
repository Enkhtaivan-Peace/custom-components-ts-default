import styled, { css } from "styled-components";
import {
  Padding,
  Margin,
  IPadding,
  BorderType,
  IMargin,
  Border,
} from "./styledFunctions";
export const Flex = styled.div<{
  fullWidth?: boolean;
  width?: number;
  gap?: number;
  column?: boolean;
  between?: boolean;
  yCenter?: boolean;
  xCenter?: boolean;
  flexEnd?: boolean;
  flexStart?: boolean;
  padding?: IPadding;
  margin?: IMargin;
  rounded?: boolean;
  border?: BorderType;
  borderFull?: boolean;
  borderRadius?: number;
}>`
  display: flex;
  flex-direction: ${({ column }) => (column ? "column" : "row")};
  flex-wrap: wrap;
  width: ${({ width, fullWidth }) =>
    fullWidth ? "100%" : (width && `${width}px`) || "auto"};
  gap: ${({ gap }) => (gap ? gap : "0")}px;
  ${Padding}
  ${Margin}
  ${Border}
  border-radius: ${({ rounded }) => (rounded ? "4px" : "0")};
  ${({ between }) => {
    return (
      between &&
      css`
        justify-content: space-between;
      `
    );
  }};
  ${({ yCenter }) => {
    return (
      yCenter &&
      css`
        align-items: center;
      `
    );
  }};
  ${({ xCenter }) => {
    return (
      xCenter &&
      css`
        justify-content: center;
      `
    );
  }};
  ${({ flexEnd }) => {
    return (
      flexEnd &&
      css`
        justify-content: flex-end;
      `
    );
  }};
  ${({ flexStart }) => {
    return (
      flexStart &&
      css`
        justify-content: flex-start;
      `
    );
  }};
  @media (min-width: 580px) {
    flex-direction: ${({ column }) => (column ? "column" : "row")};
  }
`;

interface IGrid {
  gap?: number;
  margin?: IMargin;
  padding?: IPadding;
}
export const Grid = styled.div<IGrid>`
  display: grid;
  height: fit-content;
  gap: ${({ gap }) => (gap ? gap : "0")}px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  ${Padding}
  ${Margin}
`;

export const Container = styled.div`
  width: 100%;
  position: relative;
  margin-right: auto;
  margin-left: auto;
`;
