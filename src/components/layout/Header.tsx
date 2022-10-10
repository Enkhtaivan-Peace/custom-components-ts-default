import React from "react";
import { IPadding } from "styles/styledFunctions";
import { HeaderCss, layoutPadding } from "./layoutCss";
import { useWindowSize } from "usehooks-ts";
import Hamburger from "components/ui/hamburger/Hamburger";
import { Variant } from "styles/styleTypes";
interface IHeader {
  height?: number;
  padding?: IPadding;
  variant?: Variant;
  shadow?: boolean;
}
const Header: React.FC<IHeader> = ({ shadow, height, padding, variant }) => {
  const windowSize = useWindowSize();
  return (
    <HeaderCss
      variant={variant}
      height={height}
      padding={padding ? padding : layoutPadding}
      shadow={shadow}
    >
      {windowSize.width < 900 && <Hamburger />}
      Header Item
    </HeaderCss>
  );
};

export default Header;
