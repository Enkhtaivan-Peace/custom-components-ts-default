import React, { useState, useEffect } from "react";
import RadioUiV2 from "./RadioUiV2";
import { RList } from "./_style";
const RadioList = (props: any) => {
  const { defaultValue, column } = props;
  console.log("radiolist: ", props);
  const [activeId, setActiveId] = useState<number | null>(
    defaultValue ? defaultValue : null
  );
  console.log("active radio: ", activeId);

  return (
    <RList column={column}>
      {props.radioOptions.map((radio: any, idx: number) => (
        <RadioUiV2
          key={"radio-" + idx}
          id={idx}
          item={radio}
          activeId={activeId!}
          inputname={props.inputname}
          label={props.label}
          disabled={props.disabled}
          onClick={() => setActiveId(idx)}
        />
      ))}
    </RList>
  );
};

export default React.memo(RadioList);
