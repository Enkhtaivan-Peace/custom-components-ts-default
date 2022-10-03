import React from "react";
import { ContentCss, layoutPadding } from "./layoutCss";
interface IContent {
  children?: React.ReactNode;
  bg?: string;
}
const Content: React.FC<IContent> = ({ children, bg }) => {
  return (
    <ContentCss padding={layoutPadding} bgColor={bg}>
      {children}
    </ContentCss>
  );
};

export default Content;
