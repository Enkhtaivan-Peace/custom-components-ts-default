import React from "react";
import Box from "components/ui/box/Box";
import { Grid } from "styles/globalLayout";
const GridPage = () => {
  return (
    <>
      <Grid gap={10}>
        <Box shadow>default box with shadow</Box>
        <Box bg="yellow" shadow>
          1 with shadow
        </Box>
        <Box bg="yellow" shadow>
          2 with shadow
        </Box>
        <Box bg="yellow" shadow>
          3 with shadow
        </Box>
        <Box bg="yellow">4</Box>
        <Box bg="yellow">5</Box>
        <Box bg="yellow">6</Box>
        <Box bg="yellow">7</Box>
        <Box bg="yellow">8</Box>
        <Box bg="yellow">9</Box>
        <Box bg="yellow">10</Box>
        <Box bg="yellow">11</Box>
      </Grid>
      <Grid gap={10} margin={{ mt: 20 }}>
        <Box bg="green" shadow>
          green 1
        </Box>
        <Box bg="green">green 2</Box>
        <Box bg="green">green 2</Box>
      </Grid>
      <Grid gap={10} margin={{ mt: 20 }}>
        <Box bg="green">green 1</Box>
        <Box bg="green">green 2</Box>
      </Grid>
      <Grid gap={10} margin={{ mt: 20 }}>
        <Box bg="green">green 1</Box>
      </Grid>
    </>
  );
};

export default GridPage;
