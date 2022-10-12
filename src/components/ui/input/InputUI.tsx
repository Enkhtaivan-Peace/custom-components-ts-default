import { useInputText } from "components/common/ui/inputHooks";
import React, { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import Input from "./Input";
import { IInput } from "./_interface";

const InputUI = ({ inputname, value, placeholder }: IInput) => {
  const [inputVal, setInputVal] = useState<string | null>(null);
  const ref = useRef(null) as React.MutableRefObject<any>;
  const { inputTextValue: updatedVal } = useInputText(
    inputname,
    value ? value : inputVal
  );

  console.log(`last updated input store value:`, updatedVal);
  return (
    <>
      <Input
        ref={ref}
        value={value}
        inputname={inputname}
        placeholder={placeholder}
        onChange={(e: React.ChangeEvent<any>) => setInputVal(e.target.value)}
      />
    </>
  );
};

export default InputUI;
