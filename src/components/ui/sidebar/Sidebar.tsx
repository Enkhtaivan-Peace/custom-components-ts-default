import React from "react";
import { ISidebar } from "./_interface";
import { SidebarMenuCss } from "./_styles";
const Sidebar = ({ open }: ISidebar) => {
  return (
    <SidebarMenuCss open={open}>
      {" "}
      <a href="/">
        <span role="img" aria-label="about us">
          💁🏻‍♂️
        </span>
        About us
      </a>
      <a href="/">
        <span role="img" aria-label="price">
          💸
        </span>
        Pricing
      </a>
      <a href="/">
        <span role="img" aria-label="contact">
          📩
        </span>
        Contact
      </a>
    </SidebarMenuCss>
  );
};

export default React.memo(Sidebar);
