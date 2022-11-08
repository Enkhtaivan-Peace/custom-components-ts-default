import React from "react";
import Tooltip from "components/ui/tooltip/Tooltip";
import styled from "styled-components";

const TooltipPageStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  div {
    margin: 20px;
  }
`;
const TooltipPage = () => {
  return (
    <TooltipPageStyled>
      <Tooltip text="hover me i am tooltip! top" top />
      <br />
      <Tooltip text="hover me i am tooltip! bottom" bottom />
      <br />
      <Tooltip text="hover me i am tooltip! left" left />
      <br />
      <Tooltip text="hover me i am tooltip right!" right />
      <br />
      <Tooltip text="hover me i am tooltip!" />
    </TooltipPageStyled>
  );
};

export default TooltipPage;
