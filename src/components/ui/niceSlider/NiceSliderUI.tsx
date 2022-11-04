import React from "react";
import NiceSlider from "./NiceSlider";
import { NSliderProvider } from "./_context";

const NiceSliderUI = () => {
  return (
    <NSliderProvider>
      <NiceSlider />
    </NSliderProvider>
  );
};

export default NiceSliderUI;
