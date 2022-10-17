import React, { useState, useEffect } from "react";
import { CheckStyle, CheckWrap, RealCheck } from "./_style";
import { ICHeckbox } from "./_interface";
import { BsCheck2 } from "react-icons/bs";
const Checkbox = (props: ICHeckbox) => {
  const { label, checked, disabled, inputname, onChange, fill } = props;
  console.log(checked, disabled);
  return (
    <CheckWrap>
      <RealCheck disabled={disabled}>
        <CheckStyle
          type="checkbox"
          name={inputname}
          checked={checked}
          onChange={() => (disabled ? () => console.log("") : onChange!())}
          disabled={disabled ? true : false}
        />
        {checked && (
          <BsCheck2
            color="white"
            fontWeight={"bold"}
            onClick={() =>
              disabled
                ? () => console.log("")
                : onChange
                ? onChange!()
                : () => console.log("")
            }
          />
        )}
      </RealCheck>
      {label && (
        <label>
          {label}- {checked ? "checked" : "unchecked"}
        </label>
      )}
    </CheckWrap>
  );
};

export default Checkbox;
