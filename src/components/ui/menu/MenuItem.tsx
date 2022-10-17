import React from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { IMargin, IPadding } from "styles/styledFunctions";

const LinkItem = styled(NavLink)<{
  padding?: IPadding;
  margin?: IMargin;
  color?: string;
}>`
  color: ${({ color }) => (color ? color : "initial")};
  text-transform: capitalize;
  padding: 10px;
`;

interface IMenuItem {
  href: string;
  text?: string;
  padding?: IPadding;
}

const MenuItem: React.FC<IMenuItem> = ({ text, href }) => {
  return (
    <LinkItem
      to={href}
      className={({ isActive }) => (isActive ? "active" : undefined)}
      end
    >
      {text}
    </LinkItem>
  );
};

export default MenuItem;
