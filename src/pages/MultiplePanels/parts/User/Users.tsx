import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React, { useMemo } from "react";
import { useAppSelector } from "redux/hooks";
import User from "./User";
import { UsersStyled } from "./_style";
import { Flex } from "styles/globalLayout";
import { Title } from "components/ui/typography/typography";

const Users = () => {
  const { users } = useMultiplePanelCtx();
  const { panel_search } = useAppSelector((state) => state.ui.inputText);

  const filteredUsers = useMemo(() => {
    return users!.filter((user, idx) =>
      user.firstName.toLowerCase().includes(panel_search?.toLowerCase())
    );
  }, [users, panel_search]);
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

export default Users;
