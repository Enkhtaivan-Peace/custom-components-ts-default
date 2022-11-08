import React, { useState } from "react";
import { IAccordion } from "./_interface";
import AccordionItem from "./AccordionItem";
import { AccordionStyled } from "./_style";
const Accordion = (props: IAccordion) => {
  const { accordionType, multiExpanded } = props;
  const [expandedId, setExpandedId] = useState<number>(1);
  const onExpand = (value: number) => {
    setExpandedId(value);
  };
  return (
    <AccordionStyled expandedId={expandedId} accordionType={accordionType}>
      <AccordionItem onExpand={() => onExpand(1)} />
      <AccordionItem onExpand={() => onExpand(2)} />
      <AccordionItem onExpand={() => onExpand(3)} />
      <AccordionItem onExpand={() => onExpand(4)} />
      <AccordionItem onExpand={() => onExpand(5)} />
    </AccordionStyled>
  );
};

export default Accordion;
