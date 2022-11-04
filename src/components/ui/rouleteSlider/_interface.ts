export interface IRouleteSlider {}
export interface IRSlide {
  item: {
    title: string;
    desc: string;
  };
}
export interface IRouleSliderContext {
  page: number;
  xVal: number;
  updatePrevXval: (value: number) => void;
  updateNextXval: (value: number) => void;
}
export interface ICircle {
  children: JSX.Element[];
}
