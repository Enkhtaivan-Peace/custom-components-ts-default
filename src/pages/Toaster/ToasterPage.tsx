import Button from "components/ui/button/Button";
import { TOASTER_TYPES, useToasterCtx } from "components/ui/toaster/_context";
import React from "react";
import { Flex } from "styles/globalLayout";

const ToasterPage = () => {
  const { showToaster } = useToasterCtx();
  const createToaster = () => {
    showToaster!(TOASTER_TYPES.CREATE_TOASTER, {
      title: "successfully created!",
    });
  };
  const editToaster = () => {
    showToaster!(TOASTER_TYPES.UPDATE_TOASTER, {
      title: "successfully edited!",
    });
  };

  const deleteToaster = () => {
    showToaster!(TOASTER_TYPES.DELETE_TOASTER, {
      title: "successfully deleted!",
    });
  };
  const whateverYouWantToaster = () => {
    showToaster!(TOASTER_TYPES.DELETE_TOASTER, {
      title:
        "Хүссэнээрээ toast - ийг style-тай болгох боломжтой гэдэг нь үнэн гоё!",
    });
  };
  return (
    <Flex gap={10}>
      <Button onClick={createToaster} text="create toast" success />
      <Button onClick={editToaster} text="edit toast" secondary />
      <Button onClick={deleteToaster} text="delete toast" danger />
      <Button
        onClick={whateverYouWantToaster}
        text="whatever you want toast"
        info
      />
    </Flex>
  );
};

export default ToasterPage;
