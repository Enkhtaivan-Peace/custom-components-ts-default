import React from "react";
import { ImageCss } from "./_style";
import { IImg } from "./_interface";
const Img = ({ src, width, ratio }: IImg) => {
  return <ImageCss src={src} width={width} ratio={ratio} />;
};

export default Img;
