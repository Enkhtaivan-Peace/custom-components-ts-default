import React from "react";
import Button from "../button/Button";
import { useMegaMenuContext } from "./_context";
import { IMegaMenuItem } from "./_interface";
import { MegaMenuItemStyled, MegaLink } from "./_style";
const MegaMenuItem = (props: IMegaMenuItem) => {
  const { text } = props;
  const { openSubmenu, toggleSubmenu } = useMegaMenuContext();

  const displaySubmenu = (e: any) => {
    console.log(`e.target:`, e.target);
    const page = e.target.textContent;
    const tempBtn = e.target.getBoundingClientRect();
    const center = (tempBtn.left + tempBtn.right) / 2;
    const bottom = tempBtn.bottom - 3;
    console.log(`tempBtn:`, tempBtn);
    // openSubmenu!(page, { center, bottom });
    toggleSubmenu!();
  };
  return (
    <MegaMenuItemStyled onClick={displaySubmenu}>
      <Button text={text} />
    </MegaMenuItemStyled>
  );
};

export default MegaMenuItem;
