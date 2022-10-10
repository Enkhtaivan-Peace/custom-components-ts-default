import React from "react";
import { Flex } from "styles/globalLayout";
import { IPadding } from "styles/styledFunctions";
import { Variant } from "styles/styleTypes";
import { FooterCss, layoutPadding } from "./layoutCss";
interface IFooter {
  variant?: Variant;
  padding?: IPadding;
}
const Footer: React.FC<IFooter> = ({ variant, padding }) => {
  const today = new Date();
  return (
    <FooterCss padding={padding ? padding : layoutPadding} variant={variant}>
      <Flex xCenter>{today.getFullYear()} он</Flex>
    </FooterCss>
  );
};

export default Footer;
