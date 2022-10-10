import React from "react";
import { ITable } from "./_interfaces";
const Table = (props: ITable): JSX.Element => {
  const { ...rest } = props;
  return <div>Table</div>;
};

export default Table;
