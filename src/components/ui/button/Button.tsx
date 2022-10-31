import React from "react";
import {
  TransparentBtn,
  OutlineBtnCss,
  BgBtnCss,
  ElegantBtnCss,
} from "./_style";
import { IButton, IIconButton } from "./_interface";
import { Variant } from "styles/styleTypes";

const Button = ({
  isSubmit,
  text,
  variant,
  outline,
  onClick,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  disabled,
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
  xxxl,
}: IButton) => {
  if (outline)
    return (
      <OutlineBtnCss
        type={isSubmit ? "submit" : "button"}
        variant={variant}
        onClick={onClick}
        disabled={variant === Variant.DISABLED ? true : false}
        primary={primary}
        secondary={secondary}
        success={success}
        info={info}
        warning={warning}
        danger={danger}
        light={light}
        dark={dark}
        xs={xs}
        sm={sm}
        md={md}
        lg={lg}
        xl={xl}
        xxl={xxl}
        xxxl={xxxl}
      >
        {text}
      </OutlineBtnCss>
    );
  return (
    <BgBtnCss
      disabled={variant === Variant.DISABLED ? true : false}
      type={isSubmit ? "submit" : "button"}
      onClick={onClick}
      variant={variant}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      xxxl={xxxl}
    >
      {text}
    </BgBtnCss>
  );
};

export const ElegantBtn = ({ isSubmit, text, onClick, disabled }: IButton) => {
  return (
    <ElegantBtnCss type={isSubmit ? "submit" : "button"} onClick={onClick}>
      {text}
    </ElegantBtnCss>
  );
};

export const IconBtn = ({ icon, color, onClick }: IIconButton) => {
  return (
    <TransparentBtn color={color} onClick={onClick}>
      {icon}
    </TransparentBtn>
  );
};

export default Button;
