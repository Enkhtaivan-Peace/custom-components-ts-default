import React from "react";
import { ICHeckbox } from "./_interface";

const DefaultCheckbox = (props: ICHeckbox) => {
  const { checked, label, onChange } = props;

  return (
    <>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <label>
        {label}-{}
      </label>
    </>
  );
};

export default DefaultCheckbox;
