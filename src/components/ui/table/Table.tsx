import React from "react";
import { ITable } from "./_interfaces";
import { TableWrapper } from "./_style";
import { TableHeader } from "./TableHeader";
import { TableRow } from "./TableRow";
export function Table<T>({ data, columns, row }: any): JSX.Element {
  return (
    <TableWrapper>
      <table>
        <thead>
          <TableHeader columns={columns} />
        </thead>
        <tbody>
          <TableRow data={data} columns={columns} rowData={row} />
        </tbody>
      </table>
    </TableWrapper>
  );
}

export default Table;
