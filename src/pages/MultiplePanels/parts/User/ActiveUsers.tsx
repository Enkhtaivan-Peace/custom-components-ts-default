import { Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React from "react";
import { Flex } from "styles/globalLayout";
import { Padding10 } from "styles/spacing";
import { ActiveUsersStyled } from "./_style";
import ActiveUser from "./ActiveUser";
const ActiveUsers = () => {
  const { activeUsers } = useMultiplePanelCtx();
  return (
    <ActiveUsersStyled>
      <Flex xCenter padding={Padding10}>
        <Title text={"Идэвхтэй ажилтанууд:"} info />
      </Flex>
      {activeUsers!.length > 0 &&
        activeUsers?.map((user, idx) => (
          <ActiveUser {...user} key={"active-user-" + idx} />
        ))}
    </ActiveUsersStyled>
  );
};

export default ActiveUsers;
