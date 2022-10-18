import React, { useState, useEffect } from "react";
import RadioUiV2 from "./RadioUiV2";

const RadioList = (props: any) => {
  const { defaultValue } = props;
  console.log("radiolist: ", props);
  const [activeId, setActiveId] = useState<number | null>(
    defaultValue ? defaultValue : null
  );
  console.log("active radio: ", activeId);

  return (
    <div>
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
    </div>
  );
};

export default React.memo(RadioList);
