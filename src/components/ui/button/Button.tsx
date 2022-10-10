import React from "react";
import {
  TransparentBtn,
  OutlineBtnCss,
  BgBtnCss,
  ElegantBtnCss,
} from "./_style";
import { IButton, IIconButton } from "./_interface";
import { Variant } from "styles/styleTypes";

const Button = ({ isSubmit, text, variant, outline, onClick }: IButton) => {
  if (outline)
    return (
      <OutlineBtnCss
        type={isSubmit ? "submit" : "button"}
        variant={variant}
        onClick={onClick}
        disabled={variant === Variant.DISABLED ? true : false}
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

export const IconBtn = ({ icon, color }: IIconButton) => {
  return <TransparentBtn color={color}>{icon}</TransparentBtn>;
};

export default Button;
