import React from "react";
import Img from "../image/Img";
import { ISlide } from "./_interface";
const Slide = (props: ISlide) => {
  return (
    <div>
      <Img src={props.item.img} width={100} />
    </div>
  );
};

export default Slide;
