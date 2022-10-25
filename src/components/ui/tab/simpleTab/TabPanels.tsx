import React from "react";
import { ITabPanels } from "./_interface";
import DefaultPanel from "./DefaultPanel";
import AnimatedPanels from "./AnimatedPanels";
const TabPanels = (props: ITabPanels) => {
  const { activeIndex, headerType, animatedPanel } = props;
  if (animatedPanel) {
    return <AnimatedPanels activeIndex={activeIndex} headerType={headerType} />;
  }
  return <DefaultPanel activeIndex={activeIndex} headerType={headerType} />;
};

export default TabPanels;
