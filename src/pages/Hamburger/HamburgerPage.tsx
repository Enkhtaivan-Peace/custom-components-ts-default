import React from "react";
import Ham from "components/ui/hamburger/Hamburger";
import Hamburger from "components/ui/hamburger/Hamburger";
import Sidebar from "components/ui/sidebarmenu/Sidebarmenu";
import { Flex } from "styles/globalLayout";

const HamburgerPage = () => {
  const [open, setopen] = React.useState<boolean>(false);
  return (
    <Flex gap={20}>
      <Hamburger onClick={() => setopen((prev) => !prev)} primary />
      <Hamburger onClick={() => setopen((prev) => !prev)} secondary />
      <Hamburger onClick={() => setopen((prev) => !prev)} success />
      <Hamburger onClick={() => setopen((prev) => !prev)} info />
      <Hamburger onClick={() => setopen((prev) => !prev)} warning />
      <Hamburger onClick={() => setopen((prev) => !prev)} danger />
      <Hamburger onClick={() => setopen((prev) => !prev)} light />
      <Hamburger onClick={() => setopen((prev) => !prev)} dark />
      <Sidebar open={open} />
    </Flex>
  );
};

export default React.memo(HamburgerPage);
