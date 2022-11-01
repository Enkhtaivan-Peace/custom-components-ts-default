import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React, { useMemo, useEffect } from "react";
import { useAppSelector } from "redux/hooks";
import User from "./User";
import { UsersStyled } from "./_style";
import { Flex } from "styles/globalLayout";
import { Title } from "components/ui/typography/typography";
import usersJson from "../../users.json";
const Users = () => {
  const { users, updateUsers } = useMultiplePanelCtx();
  const { panel_search } = useAppSelector((state) => state.ui.inputText);
  const usersjson = usersJson;
  const filteredUsers = useMemo(() => {
    return users?.filter((user, idx) =>
      user!.firstName?.toLowerCase().includes(panel_search?.toLowerCase())
    );
  }, [users, panel_search]);

  useEffect(() => {
    updateUsers!(usersjson);
  }, []);
  console.log(users?.filter((user) => user.firstName === "Easter"));
  return (
    <UsersStyled>
      <Flex xCenter padding={{ pt: 20, pb: 20 }}>
        <Title text="Ажилтаны жагсаалт:" info />
      </Flex>
      {filteredUsers!.length > 0 &&
        filteredUsers!.map((user, idx) => (
          <User key={"user_" + idx} {...user} />
        ))}
    </UsersStyled>
  );
};

export default React.memo(Users);
