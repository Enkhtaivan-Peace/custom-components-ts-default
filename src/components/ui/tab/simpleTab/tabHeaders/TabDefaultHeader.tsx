import React from "react";
import styled from "styled-components";
import TabHeaderBorder from "./TabHeaderBorder";
const TabDefaultHeaderStyled = styled.div<{ activeIndex: number }>`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: space-evenly;
  padding: 10px 0 0 0;
  background: burlywood;
  button {
    :nth-child(${({ activeIndex }) => activeIndex}) {
      color: chocolate;
    }
  }
`;
const TabBtns = styled.div`
  display: flex;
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
  animatedHeader?: boolean;
}
const TabDefaultHeader = (props: ITableDefaultHeader) => {
  const { activeIndex, onClick, animatedHeader } = props;
  return (
    <TabDefaultHeaderStyled activeIndex={activeIndex}>
      <TabBtns>
        <TabHeaderButton onClick={() => onClick(1)}>Tab 1</TabHeaderButton>
        <TabHeaderButton onClick={() => onClick(2)}>Tab 2</TabHeaderButton>
        <TabHeaderButton onClick={() => onClick(3)}>Tab 3</TabHeaderButton>
      </TabBtns>
      {animatedHeader && <TabHeaderBorder activeIndex={activeIndex} />}
    </TabDefaultHeaderStyled>
  );
};

export default TabDefaultHeader;
