import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Flex } from "styles/globalLayout";
import Content from "./Content";
import Footer from "./Footer";
import { useWindowSize } from "usehooks-ts";
import styled from "styled-components";
import { Variant } from "styles/styleTypes";

const AppWrapper = styled.div`
  background: rgba(245, 245, 245, 0.8);
`;
const PanelWrapper = styled.div`
  display: flex;
`;
interface ILayout {
  children?: React.ReactNode;
}
const Layout: React.FC<ILayout> = ({ children }) => {
  const windowSize = useWindowSize();
  return (
    <AppWrapper>
      <Header variant={Variant.DISABLED} />
      <PanelWrapper>
        <Sidebar variant={Variant.DISABLED} margin={{ mt: 10, mb: 10 }} />
        <Content variant={Variant.DISABLED}>{children}</Content>
      </PanelWrapper>
      <Footer variant={Variant.DISABLED} />
    </AppWrapper>
  );
};

export default Layout;
