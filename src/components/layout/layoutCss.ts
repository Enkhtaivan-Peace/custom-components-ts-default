import styled from "styled-components";
import { motion } from "framer-motion";
import {
  Padding,
  Margin,
  Border,
  BorderColor,
  Background,
  BoxShadow,
  IPadding,
  IMargin,
} from "styles/styledFunctions";
import { IVariant, Variant } from "styles/styleTypes";
import { UIBackgroundColor } from "components/ui/_uiStyle";
interface IHeader extends IVariant {
  height?: number;
  bgColor?: string;
  padding?: IPadding;
  margin?: IMargin;
  variant?: Variant;
  shadow?: boolean;
}
export const HeaderCss = styled.header<IHeader>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  height: ${({ height }) => (height ? height : "50")}px;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${UIBackgroundColor}
  box-shadow: ${({ shadow }) =>
    shadow ? "0 2px 4px 0 rgb(0 0 0 / 15%)" : "none"};
`;

export const SidebarCss = styled(motion.aside)<{
  width?: number;
  margin?: IMargin;
  padding?: IPadding;
  windowSize?: { width: number; height: number };
  variant?: Variant;
}>`
  width: ${({ width }) => (width ? width : "200")}px;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
  ${BoxShadow}
  height: 100vh;
  overflow-y: scroll;
  ::-webkit-scrollbar {
    opacity: 0;
  }
  :hover {
    ::-webkit-scrollbar {
      opacity: 1;
    }
  }
`;

export const MenuCss = styled.nav<{
  padding?: IPadding;
  margin?: IMargin;
  variant?: Variant;
  column?: boolean;
}>`
  display: flex;
  flex-direction: ${({ column }) => (column ? "column" : "row")};
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const ContentCss = styled.main<{
  width?: number;
  margin?: IMargin;
  padding?: IPadding;
  variant?: Variant;
}>`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  height: calc(100vh - 100px);
  overflow-y: scroll;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const FooterCss = styled.footer<{
  width?: number;
  margin?: IMargin;
  padding?: IPadding;
  bgColor?: string;
  variant?: Variant;
}>`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  position: fixed;
  bottom: 0;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const layoutPadding = { pt: 10, pb: 10, pl: 20, pr: 20 };
