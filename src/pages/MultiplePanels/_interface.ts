export interface IMultiplePanels {
  activeIndex: number;
  users: Array<any>;
  updateActiveIndex?: (value: number) => void;
  updateUsers?: ([]: any) => void;
  query: string;
  updateQuery?: (value: string) => void;
}
