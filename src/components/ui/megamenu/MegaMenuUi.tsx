import React from "react";
import MegaMenu from "./MegaMenu";
import SubMenu from "./SubMenu";
import { MegaMenuProvider } from "./_context";

const MegaMenuUi = () => {
  return (
    <MegaMenuProvider>
      <MegaMenu />
      <SubMenu />
    </MegaMenuProvider>
  );
};

export default MegaMenuUi;
