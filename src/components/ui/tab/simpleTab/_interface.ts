export interface ITab {
  tabTitles?: Array<string>;
  headerType?: "button" | "bordered";
  animatedPanel?: boolean;
  animatedHeader?: boolean;
}

export interface ITabButtons {
  activeIndex: number;
  onClick: (e?: any) => void;
  headerType?: string;
  animatedHeader?: boolean;
}

export interface ITabPanels {
  activeIndex: number;
  headerType: string;
  animatedPanel?: boolean;
}

export interface ITabButtonHeader {
  onClick: (e?: any) => void;
  activeIndex: number;
}
