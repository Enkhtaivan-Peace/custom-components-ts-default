import React from "react";
import { useGlobalModalContext } from "components/ui/modal/context";
import { MODAL_TYPES } from "components/ui/modal/context";
import Button from "components/ui/button/Button";
import { Variant } from "styles/styleTypes";
import { Flex } from "styles/globalLayout";
const ModalPage = () => {
  const { showModal } = useGlobalModalContext();
  const createModal = () => {
    showModal!(MODAL_TYPES.CREATE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  const updateModal = () => {
    showModal!(MODAL_TYPES.UPDATE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  const deleteModal = () => {
    showModal!(MODAL_TYPES.DELETE_MODAL, {
      title: "Create instance form",
      confirmBtn: "save",
    });
  };
  return (
    <Flex gap={10}>
      <Button
        key={"open modal"}
        text="open create modal"
        variant={Variant.PRIMARY}
        outline
        onClick={createModal}
      />
      <Button
        key={"update modal"}
        text="open update modal"
        variant={Variant.SUCCESS}
        outline
        onClick={updateModal}
      />
      <Button
        key={"delete modal"}
        text="open delete modal"
        variant={Variant.INFO}
        outline
        onClick={deleteModal}
      />
    </Flex>
  );
};

export default ModalPage;
