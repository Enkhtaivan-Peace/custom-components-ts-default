import React, { useState, useEffect } from "react";
import TabHeader from "./TabHeader";
import TabPanels from "./TabPanels";
import { ITab } from "./_interface";
import { TabStyled } from "./_style";
const Tab = (props: ITab) => {
  const { headerType, animatedPanel, animatedHeader } = props;
  const [activeIndex, setActiveIndex] = useState<number>(1);

  const handleClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <TabStyled role="tablist" aria-label="bordered tab">
      <TabHeader
        onClick={handleClick}
        activeIndex={activeIndex}
        headerType={headerType}
        animatedHeader={animatedHeader}
      />
      <TabPanels
        activeIndex={activeIndex}
        headerType={headerType!}
        animatedPanel={animatedPanel}
      />
    </TabStyled>
  );
};

export default Tab;
