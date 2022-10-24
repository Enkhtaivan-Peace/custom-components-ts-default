import ResizeObserver from "resize-observer-polyfill";
import { useCallbackRef } from "./useCallbackRef";
import { useState, useEffect, useLayoutEffect } from "react";

export function useMeasure() {
  const [element, attachRef] = useCallbackRef();
  const [bounds, setBounds] = useState({});

  useLayoutEffect(() => {
    function onResize([entry]: any) {
      setBounds({
        height: entry.contentRect.height,
        width: entry.contentRect.width,
      });
    }

    const observer = new ResizeObserver(onResize as any);

    if (element) {
      observer.observe(element as any);
    }

    return () => {
      observer.disconnect();
    };
  }, [element]);

  return {
    bounds,
    ref: attachRef,
  };
}
