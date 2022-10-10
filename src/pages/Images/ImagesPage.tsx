import React from "react";
import Img from "components/ui/image/Img";
import { Flex } from "styles/globalLayout";
import { Images } from "utils/AllImages";
const ImagesPage = () => {
  return (
    <Flex gap={10}>
      <Img src={Images.apple} width={100} />
      <Img src={Images.apple2} width={100} />
      <Img src={Images.cherry} width={100} />
      <Img src={Images.cherry2} width={100} />
    </Flex>
  );
};

export default ImagesPage;
