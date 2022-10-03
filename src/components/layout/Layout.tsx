import React from "react";
import Header from "./Header";
import Menu from "./Menu";
import Sidebar from "./Sidebar";
import { Flex } from "styles/layoutStyle";
import Content from "./Content";
import Footer from "./Footer";
interface ILayout {
  children?: React.ReactNode;
}
const Layout: React.FC<ILayout> = ({ children }) => (
  <div>
    <Header bg="#689bed" />
    <Flex>
      <Sidebar />
      <Content bg="#88eba2">{children}</Content>
    </Flex>
    <Footer bg="#7ed6d5" />
  </div>
);

export default Layout;
