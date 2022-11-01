import React, { useEffect, useState } from "react";
import Box from "components/ui/box/Box";
import { getUsers } from "../dummy";
import { useMultiplePanelCtx } from "../_context";
import Users from "../parts/User/Users";
import AddUsers from "../parts/User/AddUser";
import { PanelStyled } from "./_style";

const components: Array<any> = [<Users />, <AddUsers />];

const Panel1 = () => {
  const { panel1ActiveIndex } = useMultiplePanelCtx();

  return (
    <Box bg="#fff">
      <PanelStyled>{components[panel1ActiveIndex!]}</PanelStyled>
    </Box>
  );
};

export default Panel1;
