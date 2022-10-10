import React from "react";
import { Variant } from "styles/styleTypes";
import { ContentCss, layoutPadding } from "./layoutCss";
interface IContent {
  children?: React.ReactNode;
  variant?: Variant;
}
const Content: React.FC<IContent> = ({ children, variant }) => {
  return (
    <ContentCss
      padding={layoutPadding}
      margin={{ mt: 10, ml: 10, mr: 10, mb: 10 }}
      variant={variant}
    >
      {children}
    </ContentCss>
  );
};

export default Content;
