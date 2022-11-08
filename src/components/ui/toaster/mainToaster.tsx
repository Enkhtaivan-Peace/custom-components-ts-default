import React, { useRef, useEffect } from "react";
import { useToasterCtx } from "./_context";
import { IToaster } from "./_interface";
import { ToasterStyled } from "./_style";
const toastVariants = {
  hiddenLeft: { x: -100, opacity: 0 },
  hiddenTop: { y: -100, opacity: 0 },
  hiddenRight: { x: 100, opacity: 0 },
  hiddenBottom: { y: 100, opacity: 0 },
  visibleLeft: { x: 0, opacity: 1 },
  visibleTop: { y: 0, opacity: 1 },
  visibleRight: { x: 0, opacity: 1 },
  visibleBottom: { y: 0, opacity: 1 },
};
const MainToaster = (props: IToaster) => {
  const ref = useRef() as React.MutableRefObject<HTMLDivElement>;
  const { children } = props;
  const { isShowToast, offToast, store } = useToasterCtx();
  const {
    toasterProps: { position },
  } = store;
  useEffect(() => {
    const toastTimeout = setTimeout(() => {
      offToast!();
    }, 5000);
    return () => {
      window.clearTimeout(toastTimeout);
    };
  }, [isShowToast]);

  const checkInitial = () => {
    console.log(position);
    switch (position) {
      case "top":
        return "hiddenTop";
      case "left":
        return "hiddenLeft";
      case "bottom":
        return "hiddenBottom";
      case "right":
        return "hiddenRight";
      default:
        return "hiddenLeft";
    }
  };

  const checkAnimate = () => {
    console.log(position);

    switch (position) {
      case "top":
        return "visibleTop";
      case "left":
        return "visibleLeft";
      case "bottom":
        return "visibleBottom";
      case "right":
        return "visibleRight";
      default:
        return "visibleLeft";
    }
  };
  return (
    <ToasterStyled
      ref={ref}
      variants={toastVariants}
      initial={checkInitial()}
      animate={isShowToast ? checkAnimate() : checkInitial()}
      isShowtoast={Boolean(isShowToast)}
      position={position}
    >
      {children}
    </ToasterStyled>
  );
};

export default React.memo(MainToaster);
