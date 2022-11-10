import React from "react";
import { IMargin, IPadding } from "styles/styledFunctions";
import { MenuCss } from "components/layout/layoutCss";
import MenuItem from "./MenuItem";
import { Variant } from "styles/styleTypes";

interface IMenu {
  padding?: IPadding;
  margin?: IMargin;
  column?: boolean;
}
const Menu: React.FC<IMenu> = ({ padding, margin, column }): JSX.Element => {
  return (
    <MenuCss
      variant={Variant.DISABLED}
      padding={padding}
      margin={margin}
      column={column}
    >
      <MenuItem text="Нүүр" href="/" />
      <MenuItem text="Accordion" href="/accordion" />
      <MenuItem text="Tooltip" href="/tooltip" />
      <MenuItem text="List" href="/list" />
      <MenuItem text="Grid" href="/grid" />
      <MenuItem text="Loaders" href="/loader" />
      <MenuItem text="Typography" href="/typography" />
      <MenuItem text="Form" href="/form" />
      <MenuItem text="Form Elements" href="/formElements" />
      <MenuItem text="Table" href="/table" />
      <MenuItem text="Tabs" href="/tabs" />
      <MenuItem text="TextEditor" href="/editor" />
      <MenuItem text="Hamburger" href="/hamburger" />
      <MenuItem text="Modal" href="/modal" />
      <MenuItem text="Button" href="/button" />
      <MenuItem text="reduxExample" href="/reduxExample" />
      <MenuItem text="Header" href="/header" />
      <MenuItem text="Слайдер" href="/slider" />
      <MenuItem text="RouleteSlider" href="/rouleteSlider" />
      <MenuItem text="Gsap" href="/gsap" />
      <MenuItem text="Цэс/Menu/" href="/menu" />
      <MenuItem text="MegaMenu" href="/megaMenu" />
      <MenuItem text="Зураг" href="/images" />
      <MenuItem text="Sidebar" href="/sidebar" />
      <MenuItem text="Multiple Panel" href="/multiplePanels" />
      <MenuItem text="Drag and Drop" href="/dragAndDrop" />
      <MenuItem text="Framer" href="/framer" />
      <MenuItem text="Toaster" href="/toaster" />
      <MenuItem text="ScrollProgramming" href="/scrolling" />
    </MenuCss>
  );
};

export default Menu;
