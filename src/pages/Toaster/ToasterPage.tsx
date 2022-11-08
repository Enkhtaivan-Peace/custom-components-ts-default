import Button from "components/ui/button/Button";
import {
  TOASTER_POSITION,
  TOASTER_TYPES,
  useToasterCtx,
} from "components/ui/toaster/_context";
import React from "react";
import { Flex } from "styles/globalLayout";

const ToasterPage = () => {
  const { showToaster } = useToasterCtx();
  const createToaster = () => {
    showToaster!(TOASTER_TYPES.CREATE_TOASTER, {
      title: "successfully created!",
      position: TOASTER_POSITION.LEFT,
    });
  };
  const editToaster = () => {
    showToaster!(TOASTER_TYPES.UPDATE_TOASTER, {
      title: "successfully edited!",
      position: TOASTER_POSITION.TOP,
    });
  };

  const deleteToaster = () => {
    showToaster!(TOASTER_TYPES.DELETE_TOASTER, {
      title: "successfully deleted!",
      position: TOASTER_POSITION.RIGHT,
    });
  };
  const whateverYouWantToaster = () => {
    showToaster!(TOASTER_TYPES.DELETE_TOASTER, {
      title: "Хүссэнээрээ toast - ийг style-тай болгох боломжтой!",
      position: TOASTER_POSITION.BOTTOM,
    });
  };
  return (
    <Flex gap={10}>
      <Button onClick={createToaster} text="create left toast" success />
      <Button onClick={editToaster} text="edit top toast" secondary />
      <Button onClick={deleteToaster} text="delete right toast" danger />
      <Button
        onClick={whateverYouWantToaster}
        text="whatever you want bottom toast"
        info
      />
    </Flex>
  );
};

export default ToasterPage;
