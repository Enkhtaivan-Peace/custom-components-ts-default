import React from "react";
import styled from "styled-components";
import { Flex } from "styles/globalLayout";

const TabBorderedHeaderStyled = styled.div<{ activeIndex: number }>`
  display: flex;
  /* background: silver; */
  border-radius: 5px;
  a {
    :nth-child(${({ activeIndex }) => activeIndex}) {
      background: seashell;
      border-bottom: none;
    }
    :first-child() {
      border-right: none;
    }
    :nth-child(even) {
      border-left: none;
      border-right: none;
    }
    :last-child() {
      border-left: none;
    }
    /* :nth-child(2) {
      border-right: none;
    } */
  }
`;
const TabLink = styled.a`
  display: inline-block;
  width: 100%;
  padding: 10px;
  color: chocolate;
  text-align: center;
  background: burlywood;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  border: 1px solid grey;
  cursor: pointer;
  :hover {
    background: thistle;
  }
`;

interface IBorderedTabHead {
  activeIndex: number;
  onClick: (e?: any) => void;
}
const TabBorderedHeader = (props: IBorderedTabHead) => {
  const { activeIndex, onClick } = props;
  return (
    <TabBorderedHeaderStyled activeIndex={activeIndex}>
      <TabLink
        onClick={() => onClick(1)}
        role="tab"
        aria-controls={"tabpanel-1"}
      >
        Tab 1
      </TabLink>
      <TabLink
        onClick={() => onClick(2)}
        role="tab"
        aria-controls={"tabpanel-2"}
      >
        Tab 2
      </TabLink>
      <TabLink
        onClick={() => onClick(3)}
        role="tab"
        aria-controls={"tabpanel-3"}
      >
        Tab 3
      </TabLink>
    </TabBorderedHeaderStyled>
  );
};

export default TabBorderedHeader;
