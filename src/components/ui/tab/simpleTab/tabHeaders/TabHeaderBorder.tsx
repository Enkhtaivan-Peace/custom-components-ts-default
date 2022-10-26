import React from "react";
import styled from "styled-components";

interface ITBorder {
  activeIndex: number;
}
const TBorderStyled = styled.div`
  width: 100%;
  background: chocolate;
`;
const TabHeaderBorder = (props: ITBorder) => {
  return <TBorderStyled>TabHeaderBorder</TBorderStyled>;
};

export default TabHeaderBorder;
