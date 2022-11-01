export interface IMultiplePanels {
  panel1ActiveIndex: number;
  panel2ActiveIndex: number;
  panel3ActiveIndex: number;
  activeUsers: Array<any>;
  users: Array<any>;
  departments: Array<string>;
  chosenItemId: number;
  updatePanel1ActiveIndex?: (value: number) => void;
  updatePanel2ActiveIndex?: (value: number) => void;
  updatePanel3ActiveIndex?: (value: number) => void;
  updateActiveUsers?: (value: Array<any>) => void;
  removeActiveUser?: (id: string) => void;
  emptyActiveUsers: () => void;
  updateUsers?: ([]: any) => void;
  toggleUserIsWorking: (value: any) => void;
  updateChosenItemId: (value: number) => void;
  query: string;
  updateQuery?: (value: string) => void;
  updateDepartments?: (values: Array<string>) => void;
}
