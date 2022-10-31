import Img from "components/ui/image/Img";
import { Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React from "react";
import { Flex } from "styles/globalLayout";
import { ActivePerUser } from "./_style";

const ActiveUser = (props: any) => {
  const { firstName, lastName, activeDate, dep, avatar } = props;

  return (
    <ActivePerUser>
      <Flex gap={10} yCenter>
        <Img src={avatar} width={50} height={50} />
        <Title text={`${firstName} - ${lastName}`} sm secondary />
      </Flex>
    </ActivePerUser>
  );
};

export default ActiveUser;
