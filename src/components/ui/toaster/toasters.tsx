import React from "react";
import Button from "../button/Button";
import MainToaster from "./mainToaster";
import { useToasterCtx } from "./_context";

// өөр өөр style- тай toast - уудыг энд бэлтгэж глобал байдлаар дуудна
export const CreateToaster = (props: any) => {
  const { hideToaster } = useToasterCtx();
  const { title } = props;

  const closeToaster = () => {
    hideToaster!();
  };
  return (
    <MainToaster>
      {title}
      <Button primary text="close" onClick={closeToaster} />
    </MainToaster>
  );
};

export const EditToaster = (props: any) => {
  const { hideToaster } = useToasterCtx();
  const { title } = props;

  const closeToaster = () => {
    hideToaster!();
  };
  return (
    <MainToaster>
      {title}
      <Button primary text="close" onClick={closeToaster} />
    </MainToaster>
  );
};

export const DeleteToaster = (props: any) => {
  const { hideToaster } = useToasterCtx();
  const { title } = props;

  const closeToaster = () => {
    hideToaster!();
  };
  return (
    <MainToaster>
      {title}
      <Button primary text="close" onClick={closeToaster} />
    </MainToaster>
  );
};

export const HiddenToaster = () => {
  return <></>;
};
