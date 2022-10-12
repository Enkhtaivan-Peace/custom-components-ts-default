import React, { useState } from "react";
import { HamCss } from "./_style";
import { IHam } from "./_interface";
const Hamburger: React.FC<IHam> = () => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <HamCss open={open} onClick={() => setOpen((prev) => !prev)}>
      <div />
      <div />
      <div />
    </HamCss>
  );
};

export default Hamburger;
