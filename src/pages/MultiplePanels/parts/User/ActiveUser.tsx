import { IconBtn } from "components/ui/button/Button";
import Img from "components/ui/image/Img";
import { Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React from "react";
import { Flex } from "styles/globalLayout";
import { ActivePerUser } from "./_style";
import { MdUndo } from "react-icons/md";
const ActiveUser = (props: any) => {
  const { id, firstName, lastName, activeDate, dep, avatar } = props;
  const { removeActiveUser, toggleUserIsWorking } = useMultiplePanelCtx();
  const undoActiveUser = () => {
    const activeUser = { id, firstName, lastName };
    removeActiveUser!(id);
    toggleUserIsWorking!(activeUser);
  };
  return (
    <ActivePerUser>
      <Flex yCenter between>
        <Flex gap={10} yCenter>
          <Img
            src={avatar}
            width={50}
            height={50}
            alt={`active-user-${firstName}`}
          />
          <Title text={`${firstName} - ${lastName} `} sm secondary />
          <Title text={`/ ${dep} /`} sm secondary />
        </Flex>
        <IconBtn icon={<MdUndo />} onClick={undoActiveUser} />
      </Flex>
    </ActivePerUser>
  );
};

export default ActiveUser;
