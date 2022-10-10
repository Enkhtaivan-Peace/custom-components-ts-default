import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Flex } from "styles/layoutStyle";
import Content from "./Content";
import Footer from "./Footer";
import { useWindowSize } from "usehooks-ts";
import styled from "styled-components";

const PanelWrapper = styled.div`
  display: flex;
`;
interface ILayout {
  children?: React.ReactNode;
}
const Layout: React.FC<ILayout> = ({ children }) => {
  const windowSize = useWindowSize();
  return (
    <div>
      <Header bg="#689bed" />
      <PanelWrapper>
        <Sidebar />
        <Content bg="#88eba2">{children}</Content>
      </PanelWrapper>
      <Footer bg="#7ed6d5" />
    </div>
  );
};

export default Layout;
