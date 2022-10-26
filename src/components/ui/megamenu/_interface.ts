export interface IMegaMenu {}
export interface IMegaMenuItem {
  text: string;
}

export interface IPage {
  page: string;
  links: Array<string> | [];
}
export interface IMegaMenuContext {
  isSidebarOpen: boolean;
  isSubmenuOpen: boolean;
  page: any;
  location: any;
  openSidebar: () => void;
  closeSidebar: () => void;
  //   openSubmenu: (text: string, coordinates: any) => void;
  openSubmenu: () => void;
  closeSubmenu: () => void;
  toggleSubmenu: () => void;
}
