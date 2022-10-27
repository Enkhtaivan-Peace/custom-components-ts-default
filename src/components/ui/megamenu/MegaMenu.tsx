import React, { useEffect, useState } from "react";
import MegaMenuItem from "./MegaMenuItem";
import { useMegaMenuContext } from "./_context";
import { IMegaMenu } from "./_interface";
import { MegaMenuStyled } from "./_style";
const MegaMenu = (props: IMegaMenu) => {
  const { openSubmenu, activeIndex } = useMegaMenuContext();
  useEffect(() => {
    const megaMenu = document.getElementById("megaMenu");
    megaMenu?.addEventListener("mouseenter", openSubmenu!);
    return () => {
      megaMenu?.removeEventListener("mouseenter", openSubmenu!);
    };
  }, []);
  useEffect(() => {
    console.log(activeIndex);
  });
  return (
    <MegaMenuStyled id="megaMenu" activeIndex={activeIndex as number}>
      <ul>
        <MegaMenuItem id="menu1" text={"home"} />
        <MegaMenuItem id="menu2" text={"profile"} />
        <MegaMenuItem id="menu3" text={"products"} />
        <MegaMenuItem id="menu4" text={"contact"} />
      </ul>
    </MegaMenuStyled>
  );
};

export default MegaMenu;
