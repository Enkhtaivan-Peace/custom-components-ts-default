import { IconBtn } from "components/ui/button/Button";
import { SmallText, Title } from "components/ui/typography/typography";
import React from "react";
import { Flex } from "styles/globalLayout";
import { UserStyled } from "./_style";
import { BiExit } from "react-icons/bi";
import Img from "components/ui/image/Img";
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
  //   console.log(props);
  const chooseUser = () => {
    console.log("choose user function ...");
  };
  return (
    <UserStyled>
      <Flex column between>
        <Flex gap={10} yCenter>
          <Img src={avatar} alt={"employee-" + "firstname"} width={50} />
          <Title text={`${firstName} - ${lastName}`} sm secondary />
        </Flex>
        <SmallText str={30} text={desc} />
      </Flex>
      <IconBtn
        icon={<BiExit />}
        onClick={chooseUser}
        color="var(--color-primary)"
      />
    </UserStyled>
  );
};

export default User;
