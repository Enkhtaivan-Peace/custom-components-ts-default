import React from "react";
import Button from "../button/Button";
import RSlide from "./NSlide";
import { useNSliderCtx } from "./_context";
import { INiceSlider } from "./_interface";
import { NSliderStyled, NSlideContainer, ControlsStyled } from "./_style";
const NiceSlider = (props: INiceSlider) => {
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
  const { updatePrevXval, updateNextXval, xVal } = useNSliderCtx();
  const handlePrev = () => {
    console.log("prev");
    updatePrevXval!(10);
  };
  const handleNext = () => {
    console.log("next");
    updateNextXval!(10);
  };
  console.log("xVal", xVal);
  return (
    <NSliderStyled>
      <NSlideContainer xVal={xVal}>
        {items?.length > 0 &&
          items.map((item, idx) => <RSlide key={"slide" + idx} item={item} />)}
      </NSlideContainer>
      <ControlsStyled>
        <Button text="prev" primary sm onClick={handlePrev} />
        <Button text="next" primary sm onClick={handleNext} />
      </ControlsStyled>
    </NSliderStyled>
  );
};

export default NiceSlider;
