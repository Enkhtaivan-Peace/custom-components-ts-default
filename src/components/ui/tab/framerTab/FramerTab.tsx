import React, { useRef, useState, useEffect } from "react";
import { useMeasure } from "./_hooks/useMeasure";
import { IFramerTab } from "./_interface";
import {
  FramerTabStyled,
  TabList,
  TabItem,
  Slider,
  PanelContent,
} from "./_style";

const tabs = ["Calendar", "Browser", "Store", "Friends", "Followers"];

const FramerTab = (props: IFramerTab) => {
  const [value, setValue] = useState<number>(1);
  const [slider, setSlider] = useState<any>({ left: 0, right: 0 });
  const tabListRef = useRef() as React.MutableRefObject<any>;
  const childRefs = useRef(new Map());

  const { bounds, ref } = useMeasure();

  useEffect(() => {
    const target = childRefs.current.get(value);
    const container = tabListRef.current;
    if (target) {
      const cRect = container.getBoundingClientRect();
      // when container is `display: none`, width === 0.
      // ignore this case
      if (cRect.width === 0) {
        return;
      }

      const tRect = target.getBoundingClientRect();
      const left = tRect.left - cRect.left;
      const right = cRect.right - tRect.right;

      setSlider({
        hasValue: true,
        left: left + 8,
        right: right + 8,
      });
    }
  }, [value, bounds]);
  return (
    <FramerTabStyled shadow ref={ref}>
      <TabList ref={tabListRef}>
        {tabs.map((tab, i) => (
          <TabItem>{tab}</TabItem>
        ))}
        {slider.hasValue && (
          <Slider
            layout
            // initial={{ bounceDamping: 3 }}
            style={{
              left: slider.left,
              right: slider.right,
            }}
          />
        )}
      </TabList>
      {/* <PanelContent>tab 1</PanelContent>
      <PanelContent>tab 2</PanelContent>
      <PanelContent>tab 3</PanelContent> */}
    </FramerTabStyled>
  );
};

export default FramerTab;
