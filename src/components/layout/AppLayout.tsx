import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Content from "./Content";
import Footer from "./Footer";
import styled from "styled-components";
import { Variant } from "styles/styleTypes";

const AppWrapper = styled.div`
  position: relative;
  background: rgba(245, 245, 245, 0.8);
`;
const PanelWrapper = styled.div`
  display: flex;
`;
interface ILayout {
  children?: React.ReactNode;
}
const AppLayout: React.FC<ILayout> = ({ children }) => {
  return (
    <AppWrapper>
      <Header shadow />
      <PanelWrapper>
        <Sidebar
          variant={Variant.DISABLED}
          margin={{ mt: 10, mb: 10 }}
          padding={{ pb: 100 }}
        />
        <Content variant={Variant.DISABLED}>{children}</Content>
      </PanelWrapper>
      <Footer variant={Variant.DISABLED} />
    </AppWrapper>
  );
};

export default AppLayout;
