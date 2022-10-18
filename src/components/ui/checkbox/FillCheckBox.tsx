import React from "react";
import { ICHeckbox } from "./_interface";
import {
  CheckStyle,
  CheckWrap,
  FillCheck,
  FillCheckStyled,
  RealCheck,
} from "./_style";

const FillCheckBox = (props: ICHeckbox) => {
  const { label, checked, disabled, inputname, onChange } = props;
  return (
    <CheckWrap>
      <FillCheck disabled={disabled}>
        <FillCheckStyled
          type="checkbox"
          name={inputname}
          checked={checked}
          onChange={() => (disabled ? () => console.log("") : onChange!())}
          disabled={disabled ? true : false}
          filled
        />
      </FillCheck>
      {label && (
        <label>
          {label}- {checked ? "checked" : "unchecked"}
        </label>
      )}
    </CheckWrap>
  );
};

export default FillCheckBox;
