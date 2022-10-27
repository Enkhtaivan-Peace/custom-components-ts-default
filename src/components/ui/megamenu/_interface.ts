export interface IMegaMenu {}
export interface IMegaMenuItem {
  id: string;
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
  activeIndex: number;
  updateActiveIndex: (value: number) => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  setClientRect: (text: string, coordinates: any) => void;
  openSubmenu: () => void;
  closeSubmenu: () => void;
  toggleSubmenu: () => void;
}
