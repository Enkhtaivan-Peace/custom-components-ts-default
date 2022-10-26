import Box from "components/ui/box/Box";
import Tab from "components/ui/tab/simpleTab/Tab";
import FramerTab from "components/ui/tab/framerTab/FramerTab";
import { Title } from "components/ui/typography/typography";
import React from "react";
import { Grid } from "styles/globalLayout";

const TabsPage = () => {
  return (
    <>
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
      <Grid margin={{ mb: 20 }}>
        <Box>
          <Title text="Animated  Panels tab: " secondary />
          <Tab animatedPanel animatedHeader />
        </Box>
      </Grid>
      {/* <Grid>
        <Box>
          <Title text="Animated  tab" secondary />
          <FramerTab />
        </Box>
      </Grid> */}
    </>
  );
};

export default TabsPage;
