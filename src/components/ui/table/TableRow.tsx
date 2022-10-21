import React from "react";
import { TableRowItem } from "./_style";
import { IColumn } from "./_interfaces";
interface Props<T> {
  data: T[];
  columns: IColumn<T>[];
  rowData: any;
}

export function TableRow<T>({ data, columns, rowData }: Props<T>): JSX.Element {
  return (
    <>
      {data.map((item, itemId) => (
        <TableRowItem key={"table-body-" + itemId}>
          {rowData(item, itemId)}
        </TableRowItem>
      ))}
    </>
  );
}
