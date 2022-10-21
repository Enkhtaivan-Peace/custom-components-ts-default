import React from "react";
import styled from "styled-components";
import { BoxShadow, IMargin, IPadding } from "styles/styledFunctions";

interface IBox {
  bg?: string;
  shadow?: boolean;
  // padding?: IPadding;
  // margin?: IMargin;
  children?: React.ReactNode;
}

const BoxCss = styled.div<IBox>`
  height: fit-content;
  ${BoxShadow}
  background-color: ${({ bg }) => (bg ? bg : "transparent")};
`;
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
