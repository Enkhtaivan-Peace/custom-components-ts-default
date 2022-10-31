import React, { useState, useCallback } from "react";
import { useWindowSize, useDebounce } from "usehooks-ts";
import Menu from "components/ui/menu/Menu";
import { IMargin, IPadding } from "styles/styledFunctions";
import { layoutPadding, SidebarCss } from "./layoutCss";
import { Variant } from "styles/styleTypes";

interface ISidebar {
  width?: number;
  margin?: IMargin;
  padding?: IPadding;
  variant?: Variant;
}
const Sidebar: React.FC<ISidebar> = ({ width, margin, padding, variant }) => {
  const windowSize = useWindowSize();
  const sidebarVariants = {
    hidden: {
      opacity: 0,
      x: "-100vw",
    },
    visible: {
      opacity: 1,
      x: 0,
    },
    exit: {
      width: 0,
      x: "-200vw",
      transition: { ease: "easeInOut" },
    },
  };

  const showScrollbar = useCallback(() => {}, []);
  return (
    <SidebarCss
      variants={sidebarVariants}
      initial="hidden"
      animate={windowSize.width < 900 ? "exit" : "visible"}
      exit="exit"
      width={width}
      margin={margin}
      padding={padding}
      variant={variant}
      onMouseOver={showScrollbar}
    >
      <Menu column />
    </SidebarCss>
  );
};

export default Sidebar;
