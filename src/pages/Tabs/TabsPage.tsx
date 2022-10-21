import Box from "components/ui/box/Box";
import Tab from "components/ui/tab/Tab";
import { Title } from "components/ui/typography/typography";
import React from "react";
import { Grid } from "styles/globalLayout";

const TabsPage = () => {
  return (
    <Grid gap={10}>
      <Box>
        <Title text="Default Header Tab:" secondary />
        <Tab />
      </Box>
      <Box>
        <Title text="Button Header Tab:" secondary />
        <Tab headerType="button" />
      </Box>
      <Box>
        <Title text="Bordered Header Tab:" secondary />
        <Tab headerType="bordered" />
      </Box>
    </Grid>
  );
};

export default TabsPage;
