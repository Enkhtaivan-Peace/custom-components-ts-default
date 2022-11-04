import React from "react";
import RouleteSlider from "./RouleteSlider";
import { RSliderProvider } from "./_context";
const RouleteSliderUI = () => {
  return (
    <RSliderProvider>
      <RouleteSlider />
    </RSliderProvider>
  );
};

export default RouleteSliderUI;
