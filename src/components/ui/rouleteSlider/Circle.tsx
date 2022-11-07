import React, { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ICircle } from "./_interface";
import { CircleStyled } from "./_style";
const Circle = (props: ICircle) => {
  const { children } = props;
  const circleRef = useRef() as React.MutableRefObject<HTMLDivElement>;

  return (
    <CircleStyled ref={circleRef} id="circleRoulete">
      {children}
    </CircleStyled>
  );
};

export default React.memo(Circle);
