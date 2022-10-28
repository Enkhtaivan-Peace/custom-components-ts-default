import React, { forwardRef } from "react";
import { ITextarea } from "./_interfaces";
import { TextareaStyled } from "./_style";

const Textarea = (props: ITextarea, ref: React.ForwardedRef<any>) => {
  const {
    id,
    name,
    value,
    defaultValue,
    onChange,
    rows,
    disabled,
    placeholder,
  } = props;
  return (
    <TextareaStyled
      ref={ref}
      placeholder={placeholder}
      defaultValue={defaultValue ? defaultValue : ""}
      id={id!}
      name={name}
      onChange={onChange}
      rows={rows ? rows : 15}
      disabled={disabled ? true : false}
      primary={props.primary}
      secondary={props.secondary}
      success={props.success}
      info={props.info}
      warning={props.warning}
      danger={props.danger}
    />
  );
};

export default forwardRef(Textarea);
