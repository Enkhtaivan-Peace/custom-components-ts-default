import React from "react";
import { IMargin } from "styles/styledFunctions";
import { layoutPadding, SidebarCss } from "./layoutCss";
interface ISidebar {
  width?: number;
  margin?: IMargin;
}
const Sidebar: React.FC<ISidebar> = ({ width, margin }) => {
  return (
    <SidebarCss width={width} margin={margin} padding={layoutPadding}>
      Sidebar
    </SidebarCss>
  );
};

export default Sidebar;
