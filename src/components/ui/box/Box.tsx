import React from "react";
import styled from "styled-components";
import { BoxShadow } from "styles/styledFunctions";
const BoxCss = styled.div<{ bg?: string; shadow?: boolean }>`
  height: fit-content;
  ${BoxShadow}
  background-color: ${({ bg }) => (bg ? bg : "transparent")};
`;
interface IBox {
  bg?: string;
  children?: React.ReactNode;
  shadow?: boolean;
}
const Box = ({ bg, children, shadow }: IBox) => {
  return (
    <BoxCss bg={bg} shadow={shadow}>
      {children}
    </BoxCss>
  );
};
interface IItem {
  children: React.ReactNode;
}
export const Item = ({ children }: IItem) => {
  return <BoxCss>{children}</BoxCss>;
};

export default Box;
