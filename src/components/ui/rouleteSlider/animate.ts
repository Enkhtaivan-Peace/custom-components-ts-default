import gsap from "gsap";

export const validator = (el: any): GSAPAnimation => {
  return gsap.to(el, { duration: 0.5, reversed: true, opacity: 1 });
};
