import LoaderUI from "components/ui/loader/LoaderUI";
import React from "react";
import { Grid } from "styles/globalLayout";

const LoaderPage = () => {
  return (
    <Grid gap={10}>
      <LoaderUI ovalSpin />
      <LoaderUI ringSpin />
      <LoaderUI fbSpin />
      <LoaderUI heartSpin />
      <LoaderUI fullRingSpin />
      <LoaderUI rollerSpin />
      <LoaderUI v7 />
      <LoaderUI v8 />
      <LoaderUI v9 />
      <LoaderUI v10 />
      <LoaderUI v11 />
      <LoaderUI v12 />
    </Grid>
  );
};

export default LoaderPage;
