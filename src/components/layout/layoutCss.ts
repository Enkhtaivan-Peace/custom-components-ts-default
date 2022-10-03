import styled from "styled-components";
import { motion } from "framer-motion";
import {
  Padding,
  Margin,
  Border,
  BorderColor,
  Background,
  IPadding,
  IMargin,
} from "styles/styledFunctions";
export const HeaderCss = styled.header<{
  height?: number;
  bgColor?: string;
  padding?: IPadding;
}>`
  display: flex;
  align-items: center;
  height: ${({ height }) => (height ? height : "50")}px;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const SidebarCss = styled(motion.aside)<{
  width?: number;
  margin?: IMargin;
  padding?: IPadding;
  windowSize?: { width: number; height: number };
}>`
  width: ${({ width }) => (width ? width : "200")}px;
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const MenuCss = styled.nav<{ padding?: IPadding }>`
  display: flex;
  flex-direction: column;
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
  bgColor?: string;
}>`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  height: calc(100vh - 50px);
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
}>`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  ${Padding}
  ${Margin}
  ${Border}
  ${BorderColor}
  ${Background}
`;

export const layoutPadding = { pt: 10, pb: 10, pl: 20, pr: 20 };
