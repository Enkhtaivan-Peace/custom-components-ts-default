import React, { useState, useRef } from "react";
import { ITooltip } from "./_interface";
import { TooltipStyled, Tipbox, TipText } from "./_style";
const Tooltip = (props: ITooltip) => {
  const { text, tipView, tipText } = props;
  const tooltipRef = useRef() as React.MutableRefObject<HTMLDivElement>;
  const [isHover, setIsHover] = useState<boolean>(false);

  return (
    <TooltipStyled
      ref={tooltipRef}
      onMouseOver={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {text}
      <Tipbox isHover={isHover} {...props}>
        {tipView ? tipView : <TipText>{tipText}</TipText>}
      </Tipbox>
    </TooltipStyled>
  );
};

export default Tooltip;
