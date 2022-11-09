import React from "react";
import Tooltip from "components/ui/tooltip/Tooltip";
import styled from "styled-components";
import { SmallText, Title } from "components/ui/typography/typography";

const TooltipPageStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  div {
    margin: 20px;
  }
`;

const CustomTipView = (): JSX.Element => {
  return (
    <div style={{ width: "500px!important", background: "yellow" }}>
      <Title
        text="өгөгдөл харуулах өөрийн custom компонэнт - ийг дамжуулах боломжтой"
        danger
      />
      <SmallText text="lorem ipsum dolor set amet" />
    </div>
  );
};
const TooltipPage = () => {
  return (
    <TooltipPageStyled>
      <Tooltip text="hover me i am tooltip! top" top tipText="top tip text" />
      <br />
      <Tooltip
        text="hover me i am tooltip! bottom"
        bottom
        tipText="bottom tip text"
      />
      <br />
      <Tooltip
        text="hover me i am tooltip! left"
        left
        tipText="left tip text"
      />
      <br />
      <Tooltip
        text="hover me i am tooltip right!"
        right
        tipText="right tip text"
      />
      <br />
      <Tooltip
        text="hover me i am default tooltip!"
        tipText="default - аар  tooltip баруун талдаа харагдана"
      />
      <Tooltip
        text="hover me i am custom tipView tooltip!"
        tipView={<CustomTipView />}
      />
    </TooltipPageStyled>
  );
};

export default TooltipPage;
