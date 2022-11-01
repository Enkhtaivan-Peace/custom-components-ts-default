import Box from "components/ui/box/Box";
import { SmallText, Title } from "components/ui/typography/typography";
import React from "react";
import { Flex } from "styles/globalLayout";
import { Padding10, Padding20 } from "styles/spacing";
import Department from "../parts/Department/Department";
import DepartmentDetail from "../parts/Department/DepartmentDetail";
import Departments from "../parts/Department/Departments";
import { useMultiplePanelCtx } from "../_context";
import { PanelStyled } from "./_style";

const components = [<Departments />, <Department />, <DepartmentDetail />];
const Panel3 = () => {
  const { panel3ActiveIndex } = useMultiplePanelCtx();
  return (
    <Box bg="#fff">
      <PanelStyled>{components[panel3ActiveIndex!]}</PanelStyled>
    </Box>
  );
};

export default Panel3;
