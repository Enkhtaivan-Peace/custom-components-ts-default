import React, { useRef, useEffect } from "react";
import { Title } from "components/ui/typography/typography";
import { GsapStyled } from "./_style";
import { textIntro } from "./Animate";
const GsapPage = () => {
  let ref = useRef() as React.MutableRefObject<any>;

  useEffect(() => {
    textIntro(ref);
  }, []);
  return (
    <GsapStyled>
      <Title id="title1" text="Gsap animated title1" ref={ref} />
      <Title id="title2" text="Gsap animated title2" />
      <Title id="title3" text="Gsap animated title3" />
      <Title id="title4" text="Gsap animated title4" />
    </GsapStyled>
  );
};

export default GsapPage;
