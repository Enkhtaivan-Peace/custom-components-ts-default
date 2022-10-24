import React from "react";
import styled from "styled-components";

const TabDefaultHeaderStyled = styled.div<{ activeIndex: number }>`
  display: flex;
  justify-content: space-evenly;
  padding: 10px;
  background: burlywood;
  button {
    :nth-child(${({ activeIndex }) => activeIndex}) {
      color: chocolate;
    }
  }
`;

const TabHeaderButton = styled.button`
  width: 100%;
  color: #fff;
  outline: none;
  background: none;
  border: none;
  cursor: pointer;
`;
interface ITableDefaultHeader {
  activeIndex: number;
  onClick: (e?: any) => void;
}
const TabDefaultHeader = (props: ITableDefaultHeader) => {
  const { activeIndex, onClick } = props;
  return (
    <TabDefaultHeaderStyled activeIndex={activeIndex}>
      <TabHeaderButton onClick={() => onClick(1)}>Tab 1</TabHeaderButton>
      <TabHeaderButton onClick={() => onClick(2)}>Tab 2</TabHeaderButton>
      <TabHeaderButton onClick={() => onClick(3)}>Tab 3</TabHeaderButton>
    </TabDefaultHeaderStyled>
  );
};

export default TabDefaultHeader;
