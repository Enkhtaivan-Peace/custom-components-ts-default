import Menu from "components/ui/menu/Menu";
import { Title } from "components/ui/typography/typography";
import React from "react";

const MenuPage = () => {
  return (
    <div>
      <Title md text="default menu" />
      <Menu />
      <Title md text="column menu" />
      <Menu column />
    </div>
  );
};

export default MenuPage;
