import React, { useState, useRef } from "react";
import { ITooltip } from "./_interface";
import { TooltipStyled, TipText } from "./_style";
const Tooltip = (props: ITooltip) => {
  const { text } = props;
  const tooltipRef = useRef() as React.MutableRefObject<HTMLDivElement>;
  const [isHover, setIsHover] = useState<boolean>(false);

  return (
    <TooltipStyled
      ref={tooltipRef}
      onMouseOver={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {text}
      <TipText isHover={isHover} {...props}>
        {" "}
        Tooltip text{" "}
      </TipText>
    </TooltipStyled>
  );
};

export default Tooltip;
