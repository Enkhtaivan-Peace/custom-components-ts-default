export interface IAccordion {
  accordionType?: string;
  multiExpanded?: boolean;
}
export interface IAccordionItem extends IAccordion {
  onExpand: () => void;
}
