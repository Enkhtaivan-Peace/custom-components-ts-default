import React from "react";
import TabButtonHeader from "./tabHeaders/TabButtonHeader";
import TabBorderedHeader from "./tabHeaders/TabBorderedHeader";
import TabDefaultHeader from "./tabHeaders/TabDefaultHeader";
import { ITabButtons } from "./_interface";
import { TabHeaderStyled } from "./_style";
const TabHeader = (props: ITabButtons) => {
  const { activeIndex, onClick, headerType, animatedHeader } = props;

  function renderTabHeader(headerType: string) {
    switch (headerType) {
      case "button":
        return <TabButtonHeader activeIndex={activeIndex} onClick={onClick} />;
      case "bordered":
        return (
          <TabBorderedHeader activeIndex={activeIndex} onClick={onClick} />
        );
      default:
        return (
          <TabDefaultHeader
            activeIndex={activeIndex}
            animatedHeader={animatedHeader}
            onClick={onClick}
          />
        );
    }
  }

  return <TabHeaderStyled>{renderTabHeader(headerType!)}</TabHeaderStyled>;
};

export default TabHeader;
