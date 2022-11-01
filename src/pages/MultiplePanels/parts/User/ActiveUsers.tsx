import { Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React, { useEffect } from "react";
import { Flex } from "styles/globalLayout";
import { Padding20 } from "styles/spacing";
import { ActiveUsersStyled } from "./_style";
import ActiveUser from "./ActiveUser";
import { getDifference } from "utils/array";
const ActiveUsers = () => {
  const { users, activeUsers, emptyActiveUsers, panel1ActiveIndex } =
    useMultiplePanelCtx();

  useEffect(() => {
    /*** panel1 - ийн activeIndex - ийн өөрчлөлтөөс шалтгаалж activeUsers - өөрийгөө хоослох ёстой ***/
    emptyActiveUsers!();
  }, [panel1ActiveIndex]);
  return (
    <ActiveUsersStyled>
      <Flex xCenter padding={Padding20}>
        <Title text={"Идэвхтэй ажилтанууд:"} info />
      </Flex>
      {activeUsers!.length > 0 &&
        activeUsers?.map((user, idx) => (
          <ActiveUser {...user} key={"active-user-" + idx} />
        ))}
    </ActiveUsersStyled>
  );
};

export default React.memo(ActiveUsers);
