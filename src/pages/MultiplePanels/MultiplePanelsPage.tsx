import React from "react";
import { Container, Flex, Grid } from "styles/globalLayout";
import { MultiplePanelsProvider } from "./_context";
import Panel1 from "./panels/Panel1";
import Panel2 from "./panels/Panel2";
import Panel3 from "./panels/Panel3";
import PanelHeader from "./parts/PanelHeader/PanelHeader";
const MultiplePanelsPage = () => {
  return (
    <MultiplePanelsProvider>
      <Container>
        <PanelHeader />
        <Grid gap={10}>
          <Panel1 />
          <Panel2 />
          <Panel3 />
        </Grid>
      </Container>
    </MultiplePanelsProvider>
  );
};

export default MultiplePanelsPage;
