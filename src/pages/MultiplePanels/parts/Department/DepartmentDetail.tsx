import Button from "components/ui/button/Button";
import { SmallText, Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React, { useState, useEffect } from "react";
import { Flex } from "styles/globalLayout";
import { Padding20 } from "styles/spacing";

const DepartmentDetail = () => {
  const { updatePanel3ActiveIndex, departments, chosenItemId } =
    useMultiplePanelCtx();
  const [chosenDep, setChosenDep] = useState<string>("");

  useEffect(() => {
    setChosenDep(departments![chosenItemId!]);
  }, []);
  return (
    <Flex column padding={{ pr: 10, pl: 10 }}>
      <Flex xCenter padding={Padding20} gap={20}>
        <Title text="Хэлтэсийн дэлгэрэнгүй" info />
        <Button
          text="буцах"
          warning
          xs
          onClick={() => updatePanel3ActiveIndex!(0)}
        />
      </Flex>
      <Flex gap={10} yCenter>
        <Title text="Хэлтэсийн нэр:" warning sm />
        <SmallText text={chosenDep} />
      </Flex>
    </Flex>
  );
};

export default DepartmentDetail;
