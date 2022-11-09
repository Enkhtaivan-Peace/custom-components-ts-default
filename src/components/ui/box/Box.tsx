import React from "react";
import styled from "styled-components";
import { BoxShadow, IMargin, IPadding, Padding } from "styles/styledFunctions";

interface IBox {
  bg?: string;
  shadow?: boolean;
  padding?: IPadding;
  margin?: IMargin;
  children?: React.ReactNode;
}

const BoxCss = styled.div<IBox>`
  width: 100%;
  height: fit-content;
  ${Padding}
  /* ${BoxShadow} */
  box-shadow: 0px 0px 7px 3px rgba(0, 0, 0, 0.1);
  background-color: ${({ bg }) => (bg ? bg : "transparent")};
`;
const Box = ({ bg, children, shadow, padding }: IBox) => {
  return (
    <BoxCss bg={bg} shadow={shadow} padding={padding}>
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
