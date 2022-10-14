import React from "react";
import Header from "components/layout/Header";
import { Flex } from "styles/globalLayout";
const HeaderPage = () => {
  return (
    <Flex column gap={10}>
      <Header primary />
      <Header secondary />
      <Header success />
      <Header info />
      <Header warning />
      <Header danger shadow />
      <Header light height={100} shadow />
      <Header dark height={60} shadow />
      <Header disabled height={60} shadow />
    </Flex>
  );
};

export default React.memo(HeaderPage);
