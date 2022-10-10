export enum TableKind {
  SPECIFIED = "specified",
  TEXT = "text",
}
export interface ITable {
  isScroll?: boolean;
  isPagination?: boolean;
  headers?: Array<any>;
  data?: any;
  tableKind?: TableKind;
  row?: (rowData: any, idx: number) => any;
  onPageChanged?: (page: number) => void;
}
