import Box from "components/ui/box/Box";
import React, { useEffect } from "react";
import ActiveUsers from "../parts/User/ActiveUsers";
import DepartmentUsers from "../parts/User/DepartmentUsers";
import { useMultiplePanelCtx } from "../_context";
import { PanelStyled } from "./_style";

const components: Array<any> = [<ActiveUsers />, <DepartmentUsers />];
const Panel2 = () => {
  const { panel2ActiveIndex } = useMultiplePanelCtx();

  return (
    <Box bg="#fff">
      <PanelStyled>{components[panel2ActiveIndex!]}</PanelStyled>
    </Box>
  );
};

export default React.memo(Panel2);
