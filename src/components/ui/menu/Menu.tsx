import React from "react";
import { IPadding } from "styles/styledFunctions";
import { MenuCss } from "components/layout/layoutCss";
import MenuItem from "./MenuItem";
interface IMenu {
  padding?: IPadding;
}
const Menu: React.FC<IMenu> = ({ padding }): JSX.Element => {
  return (
    <MenuCss>
      <MenuItem text="Нүүр" href="/" />
      <MenuItem text="Лист" href="/list" />
      <MenuItem text="Грид" href="/grid" />
      <MenuItem text="Форм" href="/form" />
      <MenuItem text="Table" href="/table" />
      <MenuItem text="Hamburger" href="/hamburger" />
      <MenuItem text="Modal" href="/modal" />
      <MenuItem text="Товч" href="/button" />
      <MenuItem text="reduxExample" href="/reduxExample" />
    </MenuCss>
  );
};

export default Menu;
