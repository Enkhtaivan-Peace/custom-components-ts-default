import { useRadioBox } from "common/ui/radioboxHooks";
import React, { useState, useEffect, useRef } from "react";
import { BsCheck2 } from "react-icons/bs";
import RadioBtnV2 from "./RadioBtnV2";
import { IRadioBtn } from "./_interface";
import { Radio, RadioWrapper, RLabel } from "./_style";

const RadioUiV2 = (props: any) => {
  const { activeId, item, id, disabled } = props;
  let isActive = activeId === id;
  console.log("activeId: ", isActive);
  const {} = useRadioBox(props.inputname, activeId ? activeId : "0"); // энэ утгыг зөв тохируулвал болчихно доо

  return (
    <RadioWrapper onClick={disabled ? () => {} : props.onClick}>
      <Radio isActive={isActive} disabled={disabled}>
        {isActive && <BsCheck2 />}
      </Radio>
      <RLabel>
        {item.label} - id={props.id} - {isActive && "active"}
      </RLabel>
    </RadioWrapper>
  );
};

export default RadioUiV2;
