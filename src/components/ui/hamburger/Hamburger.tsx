import React, { useState } from "react";
import { HamCss } from "./_style";
import { IHam } from "./_interface";
const Hamburger: React.FC<IHam> = ({
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  disabled,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <HamCss
      open={open}
      onClick={() => setOpen((prev) => !prev)}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
      disabled={disabled}
    >
      <div />
      <div />
      <div />
    </HamCss>
  );
};

export default Hamburger;
