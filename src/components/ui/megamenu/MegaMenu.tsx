import React, { useEffect } from "react";
import MegaMenuItem from "./MegaMenuItem";
import { useMegaMenuContext } from "./_context";
import { IMegaMenu } from "./_interface";
import { MegaMenuStyled } from "./_style";
const MegaMenu = (props: IMegaMenu) => {
  const { closeSubmenu, toggleSubmenu, openSubmenu } = useMegaMenuContext();

  const handleSubmenu = (e: any) => {
    if (!e.target.classList.contains("link-btn")) {
      closeSubmenu!();
    }
  };

  useEffect(() => {
    const megaMenu = document.getElementById("megaMenu");
    megaMenu?.addEventListener("mouseenter", openSubmenu!);
    return () => {
      megaMenu?.removeEventListener("mouseenter", openSubmenu!);
    };
  }, []);
  return (
    <MegaMenuStyled id="megaMenu">
      <ul>
        <MegaMenuItem text={"home"} />
        <MegaMenuItem text={"profile"} />
        <MegaMenuItem text={"products"} />
        <MegaMenuItem text={"contact"} />
      </ul>
    </MegaMenuStyled>
  );
};

export default MegaMenu;
