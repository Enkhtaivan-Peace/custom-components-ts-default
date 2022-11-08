import React, { useState } from "react";
import Button from "../button/Button";
import { Title } from "../typography/typography";
import { AccordionItemStyled, AccordionPanel } from "./_style";
import { IAccordionItem } from "./_interface";
const AccordionItem = (props: IAccordionItem) => {
  const { onExpand } = props;
  const [expanded, setExpanded] = useState<boolean>(false);
  const handleClick = () => {
    setExpanded((prev) => !prev);
    onExpand!();
  };
  return (
    <AccordionItemStyled>
      <Button text="Section 1" primary onClick={handleClick} />
      <AccordionPanel expanded={expanded}>
        <Title text="Panel item 1" />
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut atque
        nesciunt dolorum odit, vitae repudiandae quam ab ducimus porro rerum
        veritatis, provident aperiam eaque eum quod a corrupti! Ab, ducimus.
      </AccordionPanel>
    </AccordionItemStyled>
  );
};

export default React.memo(AccordionItem);
