export interface ISlider {
  items?: Array<any>;
}

export interface ISlideItem {
  title: string;
  img: string;
  desc: string;
}
export interface ISlideImg {
  img: string;
}
export interface ISlide {
  id: number;
  item?: ISlideItem | ISlideImg | any;
}
