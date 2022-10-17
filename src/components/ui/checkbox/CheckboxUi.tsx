import React from "react";
import { useCheckBox } from "common/ui/checkboxHooks";
import Checkbox from "./Checkbox";
import DefaultCheckbox from "./DefaultCheckbox";
import { ICHeckbox } from "./_interface";

const CheckboxUi = (props: ICHeckbox) => {
  const { checked: defaultvalue, inputname, label, disabled } = props;
  const [isChecked, setIsChecked] = React.useState<boolean>(
    defaultvalue ? true : false
  );
  const { checkValue } = useCheckBox(
    inputname,
    inputname,
    isChecked ? true : false
  );

  return (
    <Checkbox
      label={label}
      inputname={inputname}
      checked={isChecked}
      disabled={disabled}
      onChange={(e: React.ChangeEvent<any>) => setIsChecked((prev) => !prev)}
    />
  );
};

export default CheckboxUi;
