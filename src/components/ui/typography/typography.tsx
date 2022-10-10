import React from "react";
import { TitleCss, TextCss, LabelCss } from "./_style";
import { ISize, IText, Variant } from "styles/styleTypes";
interface IWord extends ISize {
  variant?: Variant;
  italic?: boolean;
  text: string;
  str?: number;
  color?: string;
  fontSize?: number;
}
export const Title = ({
  variant,
  italic,
  text,
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
  xxxl,
  str,
}: IWord) => {
  return (
    <TitleCss
      variant={variant}
      italic={italic}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      xxxl={xxxl}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TitleCss>
  );
};

export const Text = ({ italic, text, fontSize, variant, str }: IWord) => {
  return (
    <TextCss italic={italic} variant={variant} fontSize={fontSize}>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const TinyText = ({ italic, text, variant, str }: IWord) => {
  return (
    <TextCss italic={italic} variant={variant} xs>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const SmallText = ({ italic, text, variant, str }: IWord) => {
  return (
    <TextCss italic={italic} variant={variant} sm>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const MediumText = ({ italic, text, variant, str }: IWord) => {
  return (
    <TextCss italic={italic} variant={variant} md>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const LargeText = ({ italic, text, variant, str }: IWord) => {
  return (
    <TextCss italic={italic} variant={variant} lg>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};

export const Label = ({ text, variant }: IWord) => {
  return <LabelCss variant={variant}>{text}</LabelCss>;
};

export const ErrorMsg = ({ text, italic }: IWord) => {
  return (
    <TextCss italic={italic} variant={Variant.DANGER}>
      {text}
    </TextCss>
  );
};
