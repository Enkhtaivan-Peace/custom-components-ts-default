import React, { useRef, useEffect } from "react";
import { useToasterCtx } from "./_context";
import { IToaster } from "./_interface";
import { ToasterStyled } from "./_style";
const MainToaster = (props: IToaster) => {
  const { children } = props;
  console.log(props);
  const { isShowToast, offToast } = useToasterCtx();
  const ref = useRef() as React.MutableRefObject<HTMLDivElement>;

  useEffect(() => {
    const toastTimeout = setTimeout(() => {
      offToast!();
    }, 5000);
    return () => {
      window.clearTimeout(toastTimeout);
    };
  }, [isShowToast]);
  return (
    <ToasterStyled
      ref={ref}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: isShowToast ? 0 : -200, opacity: isShowToast ? 1 : 0 }}
      isShowtoast={Boolean(isShowToast)}
    >
      {children}
    </ToasterStyled>
  );
};

export default MainToaster;
