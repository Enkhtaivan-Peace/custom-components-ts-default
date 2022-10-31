import { useTextarea } from "common/ui/textareaHooks";
import React, { useRef, useState } from "react";
import Textarea from "./Textarea";
import { ITextarea } from "./_interfaces";

const TextareaUi = (props: ITextarea) => {
  const { name, defaultValue, onChange } = props;
  const textareaRef = useRef() as React.MutableRefObject<HTMLTextAreaElement>;
  const [textareaVal, setTextareaVal] = useState<string | null>(
    defaultValue ? defaultValue : null
  );
  const { textareaValue } = useTextarea(name, textareaVal);

  const handleChange = (e?: React.ChangeEvent<any>) => {
    onChange && onChange(e?.target.value);
    setTextareaVal(e!.target.value);
  };
  return (
    <Textarea
      {...props}
      ref={textareaRef}
      onChange={handleChange}
      // onChange={onChange}
      defaultValue={defaultValue}
    />
  );
};

export default TextareaUi;
