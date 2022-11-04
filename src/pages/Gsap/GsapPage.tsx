import React, { useRef, useEffect } from "react";
import { gsap, Power3 } from "gsap";
import { Title } from "components/ui/typography/typography";
import { GsapStyled } from "./_style";
const GsapPage = () => {
  let ref = useRef() as React.MutableRefObject<any>;

  useEffect(() => {
    const t1 = gsap.timeline();

    t1.to("#title1", { x: 0, ease: "bounce.in", duration: 3 });
    t1.to("#title2", { y: 100, opacity: 0, ease: "bounce.out", duration: 3 });
    t1.to("#title3", {
      y: 100,
      opacity: 0,
      ease: "bounce.inOut",
      duration: 3,
      delay: 4,
    });
  }, []);
  return (
    <GsapStyled>
      <Title id="title1" text="Gsap animated title1" />
      <Title id="title2" text="Gsap animated title2" />
      <Title id="title3" text="Gsap animated title3" />
      <Title id="title4" text="Gsap animated title4" />
    </GsapStyled>
  );
};

export default GsapPage;
