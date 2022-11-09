import React, { useState, useEffect } from "react";
import { sliderImages } from "utils/allImages";
import Slide from "./Slide";
const Slider = () => {
  const [items, setItems] = useState<Array<any>>([]);
  useEffect(() => {
    setItems(sliderImages);
  }, []);
  console.log(sliderImages);
  return (
    <div>
      {items?.length > 0 &&
        items.map((img, idx) => (
          <Slide key={"slide-" + idx} item={img!} id={0} />
        ))}
    </div>
  );
};

export default Slider;
