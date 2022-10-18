import React from "react";
import { useCheckBox } from "common/ui/checkboxHooks";
import Checkbox from "./Checkbox";
import { ICHeckbox } from "./_interface";
import FillCheckBox from "./FillCheckBox";
import SwitchBox from "./SwitchBox";
const CheckboxUi = (props: ICHeckbox) => {
  const {
    checked: defaultvalue,
    inputname,
    label,
    disabled,
    filled,
    switchbox,
  } = props;
  const [isChecked, setIsChecked] = React.useState<boolean>(
    defaultvalue ? true : false
  );
  const { checkValue } = useCheckBox(inputname, inputname, isChecked);

  if (switchbox) {
    return (
      <SwitchBox
        label={label}
        inputname={inputname}
        checked={isChecked}
        disabled={disabled}
        onChange={(e: React.ChangeEvent<any>) => setIsChecked((prev) => !prev)}
      />
    );
  }

  if (filled) {
    return (
      <FillCheckBox
        label={label}
        inputname={inputname}
        checked={isChecked}
        disabled={disabled}
        onChange={(e: React.ChangeEvent<any>) => setIsChecked((prev) => !prev)}
      />
    );
  }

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
