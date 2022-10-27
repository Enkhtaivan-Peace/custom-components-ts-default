import React, { useEffect, useState } from "react";
import Button from "../button/Button";
import { useMegaMenuContext } from "./_context";
import { IMegaMenuItem } from "./_interface";
import { MegaMenuItemStyled, MegaLink } from "./_style";
const MegaMenuItem = (props: IMegaMenuItem) => {
  const { id, text } = props;
  const { openSubmenu, toggleSubmenu, updateActiveIndex } =
    useMegaMenuContext();
  const [clientRect, setClientRect] = useState<any>({});

  const handleHover = (e: any) => {
    console.log(`e.target:`, e.target);
    const page = e.target.textContent;
    const tempBtn = e.target.getBoundingClientRect();
    const center = (tempBtn.left + tempBtn.right) / 2;
    const bottom = tempBtn.bottom - 3;
    console.log(`tempBtn:`, tempBtn);
    setClientRect({ center, bottom });
    updateActiveIndex!(numberedId);
  };
  const arrId = id.split("");
  const numberedId = +arrId[arrId.length - 1];

  const handleMouseleave = () => {};

  const handleClick = () => {
    toggleSubmenu!();
  };
  useEffect(() => {
    const menu = document.getElementById(id);
    menu?.addEventListener("mouseover", handleHover);
    // menu?.addEventListener("mouseleave", handleMouseleave);
    return () => {
      menu?.removeEventListener("mouseover", handleHover);
      //   menu?.removeEventListener("mouseleave", handleMouseleave);
    };
  }, []);

  useEffect(() => {
    console.log(clientRect);
  }, [clientRect]);
  return (
    <MegaMenuItemStyled id={id} onClick={handleClick}>
      <Button text={text} />
    </MegaMenuItemStyled>
  );
};

export default MegaMenuItem;
