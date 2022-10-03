import React from "react";
import { Flex } from "styles/layoutStyle";
import { IPadding } from "styles/styledFunctions";
import { FooterCss, layoutPadding } from "./layoutCss";
interface IFooter {
  bg?: string;
  padding?: IPadding;
}
const Footer: React.FC<IFooter> = ({ bg, padding }) => {
  const today = new Date();
  return (
    <FooterCss padding={padding ? padding : layoutPadding} bgColor={bg}>
      <Flex xCenter>{today.getFullYear()} он</Flex>
    </FooterCss>
  );
};

export default Footer;
