import React from "react";
import { IPadding } from "styles/styledFunctions";
import { HeaderCss, layoutPadding } from "./layoutCss";
import { useWindowSize } from "usehooks-ts";
import Hamburger from "components/ui/hamburger/Hamburger";
import { IVariant, Variant } from "styles/styleTypes";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { selectGlobalStore, toggleSidebar } from "redux/sidebar/sidebarSlice";
import { Flex } from "styles/globalLayout";
import { Title } from "components/ui/typography/typography";
import Button from "components/ui/button/Button";
import useAuth from "redux/auth/useAuth";
import { useNavigate } from "react-router-dom";
interface IHeader extends IVariant {
  height?: number;
  padding?: IPadding;
  variant?: Variant;
  shadow?: boolean;
}
const Header: React.FC<IHeader> = (props) => {
  const {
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
  } = props;
  const windowSize = useWindowSize();
  const { isSidebarOpen } = useAppSelector(selectGlobalStore);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };

  const handleLogout = async () => {
    logout()
      .then(() => console.log("aaa"))
      .catch((e) => console.error(e));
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
      <Flex between yCenter fullWidth>
        <Title text="Header Item" thin />
        <Button text="Logout" primary onClick={handleLogout} />
      </Flex>
    </HeaderCss>
  );
};

export default Header;
