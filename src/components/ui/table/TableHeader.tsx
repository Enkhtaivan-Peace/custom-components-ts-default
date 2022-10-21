import React from "react";
import { IColumn } from "./_interfaces";
import { TableHeaderCell } from "./_style";
interface ITableHeader<T> {
  columns: IColumn<T>[];
}
export function TableHeader<T>(props: ITableHeader<T>): JSX.Element {
  const { columns } = props;
  return (
    <tr>
      {columns.map((column, colId) => (
        <TableHeaderCell
          key={"thead-cell-" + colId}
          style={{ width: column.width }}
        >
          {column.title}
        </TableHeaderCell>
      ))}
    </tr>
  );
}
