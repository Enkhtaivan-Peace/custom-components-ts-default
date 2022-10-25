import React, { useId } from "react";
import { ImageCss } from "./_style";
import { IImg } from "./_interface";
const Img = ({ src, width, ratio, alt }: IImg) => {
  const id = useId();
  return (
    <ImageCss
      loading="lazy"
      src={src}
      width={width}
      ratio={ratio}
      alt={alt ? alt : `img-${id}`}
    />
  );
};

export default Img;
