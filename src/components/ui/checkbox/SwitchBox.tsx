import React from "react";
import { ICHeckbox } from "./_interface";
import { Switch, SwitchStyled, CheckWrap } from "./_style";
const SwitchBox = (props: ICHeckbox) => {
  const { label, checked, disabled, inputname, onChange } = props;
  return (
    <CheckWrap>
      <SwitchStyled
        type="checkbox"
        name={inputname}
        checked={checked}
        onChange={() => (disabled ? () => console.log("") : onChange!())}
        disabled={disabled ? true : false}
      />
      <Switch />
      {label && (
        <label>
          {label}- {checked ? " checked" : " unchecked"}
        </label>
      )}
    </CheckWrap>
  );
};

export default SwitchBox;
