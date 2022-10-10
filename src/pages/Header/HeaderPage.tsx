import Header from "components/layout/Header";
import React from "react";
import { Variant } from "styles/styleTypes";
import { Flex } from "styles/globalLayout";
import Menu from "components/ui/menu/Menu";
const HeaderPage = () => {
  return (
    <Flex column gap={10}>
      <Header variant={Variant.PRIMARY} />
      <Header variant={Variant.SECONDARY} />
      <Header variant={Variant.SUCCESS} />
      <Header variant={Variant.INFO} />
      <Header variant={Variant.DANGER} />
      <Header variant={Variant.WARNING} height={60} shadow />
    </Flex>
  );
};

export default HeaderPage;
