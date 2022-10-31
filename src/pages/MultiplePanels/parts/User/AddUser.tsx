import Button from "components/ui/button/Button";
import InputUI from "components/ui/input/InputUI";
import RadioList from "components/ui/radioButton/RadioList";
import TextareaUi from "components/ui/textarea/TextareaUi";
import { SmallText, Title } from "components/ui/typography/typography";
import React from "react";
import { Flex } from "styles/globalLayout";
import { AddUserStyled } from "./_style";

const AddUser = () => {
  const radioOptions = [
    { label: "тийм", value: 1 },
    { label: "үгүй", value: 0 },
  ];
  return (
    <AddUserStyled>
      <Flex xCenter>
        <Title text="Шинээр ажилтан нэмэх:" md info />
      </Flex>
      <form>
        <Flex gap={10} column>
          <InputUI inputname={"emp_firstName"} placeholder="firstname" />
          <InputUI inputname={"emp_lastName"} placeholder="lastname" />
          <InputUI inputname={"city"} placeholder="city" />
          <InputUI inputname={"avatar"} placeholder="avatar_url" />
          <InputUI inputname={"email"} placeholder="email" />
          <div>
            <SmallText text="Is working?" />
            <RadioList
              inputname="isWorking"
              radioOptions={radioOptions}
              column
            />
          </div>
          <TextareaUi name="desc" placeholder="ажилтаны дэлгэрэнгүйг бич" />
          <Flex flexEnd>
            <Button text="Нэмэх" success />
          </Flex>
        </Flex>
      </form>
    </AddUserStyled>
  );
};

export default AddUser;
