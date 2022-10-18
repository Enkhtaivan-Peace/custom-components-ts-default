import React from "react";
import { BsCheck2 } from "react-icons/bs";
import { IRadioBtn } from "./_interface";
import { CRadioWrap, CRadioLabel, CRadio, RadioStyled } from "./_style";

const RadioBtnV2 = (props: IRadioBtn) => {
  const {
    id,
    label,
    inputname,
    onChange,
    value,
    defaultChecked,
    checked,
    chosenId,
  } = props;
  console.log(id, chosenId);
  return (
    <CRadioWrap>
      <CRadio onClick={onChange}>
        {checked && id === chosenId && <BsCheck2 />}
      </CRadio>
      <CRadioLabel>{props.label}</CRadioLabel>
    </CRadioWrap>
  );
};

export default RadioBtnV2;
