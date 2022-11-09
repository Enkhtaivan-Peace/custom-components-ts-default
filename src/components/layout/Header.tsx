import React from "react";
import { IPadding } from "styles/styledFunctions";
import { HeaderCss, layoutPadding } from "./layoutCss";
import { useWindowSize } from "usehooks-ts";
import Hamburger from "components/ui/hamburger/Hamburger";
import { IVariant, Variant } from "styles/styleTypes";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { selectGlobalStore, toggleSidebar } from "redux/sidebar/sidebarSlice";
interface IHeader extends IVariant {
  height?: number;
  padding?: IPadding;
  variant?: Variant;
  shadow?: boolean;
}
const Header: React.FC<IHeader> = ({
  shadow,
  height,
  padding,
  variant,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
}) => {
  const windowSize = useWindowSize();
  const { isSidebarOpen } = useAppSelector(selectGlobalStore);
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };
  return (
    <HeaderCss
      variant={variant}
      height={height}
      padding={padding ? padding : layoutPadding}
      shadow={shadow}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {windowSize.width < 900 && <Hamburger onClick={handleClick} />}
      Header Item
    </HeaderCss>
  );
};

export default Header;
