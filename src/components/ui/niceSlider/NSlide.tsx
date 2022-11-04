import React from "react";
import { NSlideStyled } from "./_style";
import { INSlide } from "./_interface";
const NSlide = (props: INSlide) => {
  const { item } = props;
  return (
    <NSlideStyled>
      <div>{item.title}</div>
      <div>{item.desc}</div>
    </NSlideStyled>
  );
};

export default NSlide;
