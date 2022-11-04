import React, { useRef, useEffect, useCallback } from "react";
import { ICircle } from "./_interface";
import { CircleStyled } from "./_style";
const Circle = (props: ICircle) => {
  const { children } = props;
  const circleRef = useRef() as React.MutableRefObject<HTMLDivElement>;
  let circle = {
    radius: 0,
    angle: 0,
    rotated: 0,
  };

  const circledXY = (r: number, theta: number) => {
    theta = ((theta - 90) * Math.PI) / 180;
    const x = r * Math.cos(theta);
    const y = -r * Math.sin(theta);
    console.log(x, y, "=======");
    return { x, y };
  };

  const setOptAnimate = () => {
    circle.radius = circleRef.current.clientHeight / 2;
    circle.angle = 360 / children.length;

    const rouleteSlider = window.document.getElementById("rouleteSlider");
    const sliders: any = rouleteSlider?.querySelectorAll(".slide");
    sliders.forEach((slider: any, idx: number) => {
      slider.style.left = circle.radius - slider.clientWidth / 2 + "px";
      slider.style.top = circle.radius - slider.clientHeight / 2 + "px";
      let circleXY = circledXY(circle.radius, idx * circle.angle);
      slider.style.transform =
        "translate(" +
        circleXY.x +
        "px, " +
        circleXY.y +
        "px) " +
        "rotate(" +
        (idx * -1 * circle.angle + 180) +
        "deg)";
    });
  };
  useEffect(() => {
    window.addEventListener("resize", setOptAnimate);
    return () => {
      window.removeEventListener("resize", setOptAnimate);
    };
  });

  useEffect(() => {
    setOptAnimate();
  }, []);
  return (
    <CircleStyled ref={circleRef} id="rouleteSlider">
      {children}
    </CircleStyled>
  );
};

export default React.memo(Circle);
