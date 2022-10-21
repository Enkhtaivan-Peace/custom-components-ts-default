export interface ITab {
  tabTitles?: Array<string>;
  headerType?: "button" | "bordered";
}

export interface ITabButtons {
  activeIndex: number;
  onClick: (e?: any) => void;
  headerType?: string;
}

export interface ITabPanels {
  activeIndex: number;
  headerType: string;
}

export interface ITabButtonHeader {
  onClick: (e?: any) => void;
  activeIndex: number;
}
