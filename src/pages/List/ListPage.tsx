import React from "react";
import { Title } from "components/ui/typography/typography";
import { Container, Flex, Grid } from "styles/globalLayout";
import OrderedList from "./OrderedList";
import FilteredList from "./FilteredList";
const ListPage = () => {
  return (
    <Container>
      <Grid>
        <Flex column>
          <Title text="Ordered List: " />
          <OrderedList />
        </Flex>
      </Grid>
      <Grid margin={{ mt: 100 }}>
        <Flex column>
            <Title text="Search filtered List: " />
            <FilteredList />
        </Flex>
      </Grid>
    </Container>
  );
};

export default ListPage;
