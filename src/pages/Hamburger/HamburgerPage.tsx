import React from "react";
import Ham from "components/ui/hamburger/Hamburger";
import Hamburger from "components/ui/hamburger/Hamburger";
import Sidebar from "components/ui/sidebar/Sidebar";

const HamburgerPage = () => {
  const [open, setopen] = React.useState<boolean>(false);
  return (
    <div>
      <Hamburger onClick={() => setopen((prev) => !prev)} />
      <Sidebar open={open} />
    </div>
  );
};

export default React.memo(HamburgerPage);
