import { useTextarea } from "common/ui/textareaHooks";
import React, { useRef, useState } from "react";
import Textarea from "./Textarea";
import { ITextarea } from "./_interfaces";

const TextareaUi = (props: ITextarea) => {
  const { name, value } = props;
  const textareaRef = useRef() as React.MutableRefObject<HTMLTextAreaElement>;
  const [textareaVal, setTextareaVal] = useState<string | null>(
    value ? value : null
  );
  const { textareaValue } = useTextarea(name, textareaVal);

  return (
    <Textarea
      {...props}
      ref={textareaRef}
      onChange={(e?: React.ChangeEvent<any>) => setTextareaVal(e!.target.value)}
    />
  );
};

export default TextareaUi;
