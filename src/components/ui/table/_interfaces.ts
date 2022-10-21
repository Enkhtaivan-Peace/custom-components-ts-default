export interface IColumn<T> {
  key: string;
  title: string;
  width?: number;
  render?: (column: IColumn<T>, item: T) => void;
}
export interface ITable<T> {
  data: T[];
  columns: IColumn<T>[];
}
