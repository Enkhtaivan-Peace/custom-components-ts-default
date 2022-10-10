import React, { useState, useId } from "react";
import { FcAddDatabase, FcFullTrash, FcEditImage } from "react-icons/fc";
import Button from "../button/Button";
import MainModal from "./mainModal";
import { useGlobalModalContext } from "./context";
export const CreateModal = () => {
  const { hideModal, store } = useGlobalModalContext();

  const handleModalToggle = () => {
    hideModal!();
  };
  return (
    <MainModal
      variant={"create"}
      title="Create modal"
      isCloseBtn
      onClose={handleModalToggle}
      icon={<FcAddDatabase />}
      actions={[
        <Button
          key="modal-btn-success"
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          key="modal-btn-cancel"
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      CREATE THIS THING
    </MainModal>
  );
};
export const UpdateModal = () => {
  const { hideModal, store } = useGlobalModalContext();
  const updateBtnId = useId();
  const cancelBtnId = useId();
  const handleModalToggle = () => {
    hideModal!();
  };
  return (
    <MainModal
      variant={"update"}
      title="Update modal"
      onClose={handleModalToggle}
      icon={<FcEditImage />}
      actions={[
        <Button
          key={updateBtnId}
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          key={cancelBtnId}
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      UPDATE THIS THING
    </MainModal>
  );
};

export const DeleteModal = () => {
  const { hideModal, store } = useGlobalModalContext();
  const deleteBtnId = useId();
  const cancelBtnId = useId();
  const handleModalToggle = () => {
    hideModal!();
  };
  return (
    <MainModal
      variant={"create"}
      title="Delete modal"
      onClose={handleModalToggle}
      icon={<FcFullTrash />}
      actions={[
        <Button
          key={deleteBtnId}
          text="confirm"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
        <Button
          key={cancelBtnId}
          text="cancel"
          outline
          variant="primary"
          onClick={handleModalToggle}
        />,
      ]}
    >
      DELETE THIS THING?
    </MainModal>
  );
};
