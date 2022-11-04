export interface INiceSlider {}
export interface INSlide {
  item: {
    title: string;
    desc: string;
  };
}
export interface INiceSliderContext {
  page: number;
  xVal: number;
  updatePrevXval: (value: number) => void;
  updateNextXval: (value: number) => void;
}
