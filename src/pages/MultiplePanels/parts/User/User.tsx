import { IconBtn } from "components/ui/button/Button";
import { SmallText, Title } from "components/ui/typography/typography";
import React, { useRef, useState } from "react";
import { Flex } from "styles/globalLayout";
import { UserStyled } from "./_style";
import { BiExit } from "react-icons/bi";
import Img from "components/ui/image/Img";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
const User = (props: any) => {
  const {
    activeDate,
    avatar,
    birthdate,
    city,
    dep,
    desc,
    email,
    firstName,
    id,
    lastName,
    sex,
    isWorking,
  } = props;
  const { updateActiveUsers, toggleUserIsWorking } = useMultiplePanelCtx();
  const btnRef = useRef() as React.MutableRefObject<HTMLButtonElement>;
  const chooseUser = () => {
    const selectedUser: any = {
      activeDate,
      avatar,
      birthdate,
      city,
      dep,
      desc,
      email,
      firstName,
      id,
      lastName,
      sex,
    };
    updateActiveUsers!(selectedUser);
    toggleUserIsWorking!(selectedUser);
  };
  console.log(isWorking);
  return (
    <UserStyled>
      <Flex column between>
        <Flex gap={10} yCenter>
          <Img
            src={avatar}
            alt={`employee-img-${firstName}`}
            width={50}
            height={50}
          />
          <Title text={`${firstName} - ${lastName}`} sm secondary />
        </Flex>
        <SmallText str={30} text={desc} />
      </Flex>
      <IconBtn
        ref={btnRef}
        icon={<BiExit />}
        onClick={chooseUser}
        color="var(--color-primary)"
        disabled={isWorking}
      />
    </UserStyled>
  );
};

export default React.memo(User);
