import React from "react";
import { IFieldset } from "./_interface";
import { FieldsetStyled, Legend } from "./_style";
const Fieldset = (props: IFieldset) => {
  const { title, children } = props;
  return (
    <FieldsetStyled {...props}>
      <Legend {...props}>{title}</Legend>
      {children}
    </FieldsetStyled>
  );
};

export default Fieldset;
