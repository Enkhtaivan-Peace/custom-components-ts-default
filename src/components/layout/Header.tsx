import React from "react";
import { IPadding } from "styles/styledFunctions";
import { HeaderCss, layoutPadding } from "./layoutCss";
import { useWindowSize } from "usehooks-ts";
import Hamburger from "components/ui/hamburger/Hamburger";
interface IHeader {
  bg?: string;
  height?: number;
  padding?: IPadding;
}
const Header: React.FC<IHeader> = ({ bg, height, padding }) => {
  const windowSize = useWindowSize();
  return (
    <HeaderCss
      bgColor={bg}
      height={height}
      padding={padding ? padding : layoutPadding}
    >
      {windowSize.width < 900 && <Hamburger />}
      Header
    </HeaderCss>
  );
};

export default Header;
