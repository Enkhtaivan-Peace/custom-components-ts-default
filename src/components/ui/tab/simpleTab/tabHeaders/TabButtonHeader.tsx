import React from "react";
import Button from "../../../button/Button";
import { Flex } from "styles/globalLayout";
import { ITabButtonHeader } from "../_interface";
import styled from "styled-components";

const TabButtonHeaderStyled = styled.div<{ activeIndex: number }>`
  background: burlywood;
  button:nth-child(${({ activeIndex }) => activeIndex}) {
    background-color: teal;
  }
`;

const TabButtonHeader = (props: ITabButtonHeader) => {
  const { onClick, activeIndex } = props;
  return (
    <TabButtonHeaderStyled activeIndex={activeIndex}>
      <Flex gap={10} padding={{ pt: 10, pb: 10, pl: 10, pr: 10 }}>
        <Button text="tab1" primary onClick={() => onClick(1)} />
        <Button text="tab2" primary onClick={() => onClick(2)} />
        <Button text="tab3" primary onClick={() => onClick(3)} />
      </Flex>
    </TabButtonHeaderStyled>
  );
};

export default TabButtonHeader;
