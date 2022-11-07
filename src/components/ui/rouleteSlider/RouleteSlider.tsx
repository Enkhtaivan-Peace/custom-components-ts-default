import React, { useEffect } from "react";
import Button from "../button/Button";
import { useRSliderCtx } from "./_context";
import { IRouleteSlider } from "./_interface";
import { RSliderStyled, RSlideContainer, ControlsStyled } from "./_style";
import Circle from "./Circle";
import gsap from "gsap";
const RouleteSlider = (props: IRouleteSlider) => {
  const items = [
    {
      title: "1",
      desc: "description 1",
    },
    {
      title: "2",
      desc: "description 2",
    },
    {
      title: "3",
      desc: "description 3",
    },
    {
      title: "4",
      desc: "description 4",
    },
    {
      title: "5",
      desc: "description 5",
    },
    {
      title: "6",
      desc: "description 6",
    },
    {
      title: "7",
      desc: "description 7",
    },
    {
      title: "8",
      desc: "description 8",
    },
    {
      title: "9",
      desc: "description 9",
    },
    {
      title: "10",
      desc: "description 10",
    },
    {
      title: "11",
      desc: "description 11",
    },
    {
      title: "12",
      desc: "description 12",
    },
  ];
  const { updatePrevXval, updateNextXval, xVal } = useRSliderCtx();
  const handlePrev = () => {
    updatePrevXval!(10);
  };
  const handleNext = () => {
    updateNextXval!(10);
  };

  let circle = {
    radius: 0,
    angle: 0,
    rotated: 0,
  };

  let pos: { x: number; dx: number } = {
    x: 0,
    dx: 0,
  };

  const circledXY = (r: number, theta: number) => {
    theta = ((theta - 90) * Math.PI) / 180;
    const x = r * Math.cos(theta);
    const y = -r * Math.sin(theta);
    console.log(x, y, "=======");
    return { x, y };
  };

  useEffect(() => {
    const sliderContainer = document.getElementById("RouleteSlider_container");
    const circleRoulete = document.getElementById("circleRoulete");
    const slides = document.querySelectorAll(".slide");

    const validator = gsap.to(circleRoulete, {
      duration: 0.5,
      reversed: true,
      opacity: 1,
    });
    const setOptAnimate = () => {
      circle.radius = circleRoulete!.clientHeight / 2;
      circle.angle = 360 / slides.length;
      slides.forEach((slider: any, idx: number) => {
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
    const getRotationAngle = () => {
      const obj = window.getComputedStyle(circleRoulete!, null);
      const matrix =
        obj.getPropertyValue("-webkit-transform") ||
        obj.getPropertyValue("-moz-transform") ||
        obj.getPropertyValue("-ms-transform") ||
        obj.getPropertyValue("-o-transform") ||
        obj.getPropertyValue("transform");

      let angle = 0;

      if (matrix !== "none") {
        const values = matrix.split("(")[1].split(")")[0].split(",");
        const a = values[0];
        const b = values[1];
        angle = Math.round(Math.atan2(+b, +a) * (180 / Math.PI));
      }
      // eslint-disable-next-line no-return-assign
      return angle < 0 ? (angle += 360) : angle;
    };

    const goRight = () => {
      if (validator.isActive()) {
        return;
      }
      validator.reversed() ? validator.play() : validator.reverse();

      let rotate = getRotationAngle();
      let duration = 0.5;
      circle.rotated < rotate - circle.angle
        ? (duration = 0)
        : (duration = duration);
      gsap.to(circleRoulete, {
        rotation: rotate - circle.angle,
        duration: duration,
      });
      circle.rotated = rotate - circle.angle;
    };
    const goLeft = () => {
      if (validator.isActive()) {
        return;
      }
      validator.reversed() ? validator.play() : validator.reverse();

      let rotate = getRotationAngle();
      let duration = 0.5;
      circle.rotated > rotate - circle.angle
        ? (duration = 0)
        : (duration = duration);
      gsap.to(circleRoulete, {
        rotation: rotate + circle.angle,
        duration: duration,
      });
      circle.rotated = rotate - circle.angle;
    };

    const handler = {
      keyDown: (event: any) => {
        if (event.keyCode === 38 || event.keyCode === 39) {
          goRight();
        } else if (event.keyCode === 37 || event.keyCode === 40) {
          goLeft();
        }
      },
      mouseDown: (event: any) => {
        pos = {
          x: event.clientX,
          dx: 0,
        };

        document.addEventListener("mousemove", handler.mouseMove);
        document.addEventListener("mouseup", handler.mouseUp);
      },
      touchenter: (event: any) => {
        pos = {
          x: event.touches[0].clientX,
          dx: 0,
        };

        document.addEventListener("touchend", handler.touchend);
        document.addEventListener("touchmove", handler.touchmove);
      },
      touchmove: (event: any) => {
        pos.dx = event.touches[0].clientX - pos.x;
        const radius = +(pos.dx / 200);
        let rotate = getRotationAngle();
        gsap.to(circleRoulete, { duration: 0.5, rotation: rotate + radius });
      },
      touchend: () => {
        document.removeEventListener("touchmove", handler.touchmove);
        document.removeEventListener("touchend", handler.touchend);
      },
      mouseMove: (event: any) => {
        pos.dx = event.clientX - pos.x;
        const radius = +(pos.dx / 200);
        let rotate = getRotationAngle();
        gsap.to(circleRoulete, { duration: 0.5, rotation: rotate + radius });
      },
      mouseUp: () => {
        document.removeEventListener("mousemove", handler.mouseMove);
        document.removeEventListener("mouseup", handler.mouseUp);
      },
      resize: () => {
        setOptAnimate();
      },
      bookClick: (event: any) => {
        let idx = event.currentTarget.getAttribute("book-number");
        if (!idx) {
          return;
        }
      },
    };

    window.addEventListener("keydown", handler.keyDown);
    if (circleRoulete) {
      circleRoulete.addEventListener("mousedown", handler.mouseDown);
      circleRoulete.addEventListener("touchstart", handler.touchenter);
    }
    window.addEventListener("resize", handler.resize);
    setOptAnimate();

    return () => {
      window.removeEventListener("resize", handler.resize);
      document.removeEventListener("keydown", handler.keyDown);
      if (circleRoulete) {
        circleRoulete.removeEventListener("mousedown", handler.mouseDown);
      }
    };
  }, []);
  return (
    <RSliderStyled>
      <RSlideContainer id="RouleteSlider_container" xVal={xVal}>
        <Circle>
          <div className="slide">1</div>
          <div className="slide">2</div>
          <div className="slide">3</div>
          <div className="slide">4</div>
          <div className="slide">5</div>
          <div className="slide">6</div>
          <div className="slide">7</div>
          <div className="slide">8</div>
          <div className="slide">9</div>
          <div className="slide">10</div>
          <div className="slide">11</div>
          <div className="slide">12</div>
          <div className="slide">13</div>
          <div className="slide">14</div>
          <div className="slide">15</div>
          <div className="slide">16</div>
          <div className="slide">17</div>
          <div className="slide">18</div>
        </Circle>
        {/* {items?.length > 0 &&
          items.map((item, idx) => <RSlide key={"slide" + idx} item={item} />)} */}
      </RSlideContainer>
      {/* <ControlsStyled>
        <Button text="prev" primary sm onClick={handlePrev} />
        <Button text="next" primary sm onClick={handleNext} />
      </ControlsStyled> */}
    </RSliderStyled>
  );
};

export default React.memo(RouleteSlider);
