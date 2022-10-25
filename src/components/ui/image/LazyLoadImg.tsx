import React, { useState, useRef } from "react";
import { Blurhash } from "react-blurhash";
import {
  LazyLoadImage,
  LazyLoadComponent,
} from "react-lazy-load-image-component";
import { IImg } from "./_interface";
import styled from "styled-components";
const StyledBlurhash = styled(Blurhash)``;
const LazyLoadImg = (props: IImg) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isLoadStarted, setLoadStarted] = useState<boolean>(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleLoadStarted = () => {
    setLoadStarted(true);
  };

  return (
    <>
      <LazyLoadImage
        alt={props.alt}
        src={props.src}
        width={props.width ? props.width : "100%"}
        onLoad={handleLoad}
        beforeLoad={handleLoadStarted}
      />
      {!isLoaded && isLoadStarted && (
        <StyledBlurhash
          hash={`LEHV6nWB2yk8pyo0adR*.7kCMdnj`}
          resolutionX={32}
          resolutionY={32}
          punch={1}
          width="280px"
          height="280px"
        />
      )}
    </>
  );
};

export default LazyLoadImg;
