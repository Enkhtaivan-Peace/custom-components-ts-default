import React, { useEffect, useState } from "react";
import Box from "components/ui/box/Box";
import { getUsers } from "../dummy";
import { useMultiplePanelCtx } from "../_context";
import Users from "../parts/User/Users";
import AddUsers from "../parts/User/AddUser";

const components: Array<any> = [<Users />, <AddUsers />];

const Panel1 = () => {
  const { updateUsers, activeIndex, users } = useMultiplePanelCtx();
  useEffect(() => {
    const fetchedUsers = getUsers();
    // const sortedUsers = _.sortBy(fetchedUsers, "birthDate");
    updateUsers!(fetchedUsers);
  }, []);
  console.log(users);
  return (
    <Box bg="#fff">
      <>{components[activeIndex!]}</>
    </Box>
  );
};

export default Panel1;
