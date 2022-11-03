import React, { useId } from "react";
import { ImageCss } from "./_style";
import { IImg } from "./_interface";
const Img = ({ src, width, height, ratio, alt }: IImg) => {
  const id = useId();
  console.log(src);
  return (
    <ImageCss
      loading="lazy"
      src={src}
      width={width}
      height={height}
      ratio={ratio}
      alt={alt ? alt : `img-${id}`}
    />
  );
};

export default Img;
