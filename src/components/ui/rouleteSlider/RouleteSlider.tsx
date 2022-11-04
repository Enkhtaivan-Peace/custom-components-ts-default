import React from "react";
import Button from "../button/Button";
import { useRSliderCtx } from "./_context";
import { IRouleteSlider } from "./_interface";
import { RSliderStyled, RSlideContainer, ControlsStyled } from "./_style";
import Circle from "./Circle";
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
  console.log(xVal);
  return (
    <RSliderStyled>
      <RSlideContainer xVal={xVal}>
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
