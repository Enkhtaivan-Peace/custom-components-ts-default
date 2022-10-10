import React from "react";
import styled from "styled-components";
const BoxCss = styled.div<{ bg?: string }>`
  height: fit-content;
  background-color: ${({ bg }) => (bg ? bg : "transparent")};
`;
interface IBox {
  bg?: string;
}
const Box = ({ bg }: IBox) => {
  return <BoxCss bg={bg}>Box</BoxCss>;
};
interface IItem {
  children: React.ReactNode;
}
export const Item = ({ children }: IItem) => {
  return <BoxCss>{children}</BoxCss>;
};

export default Box;
