import React from "react";
import { TitleCss, TextCss, LabelCss } from "./_style";
import { ISize, IText, IVariant, IWeight, Variant } from "styles/styleTypes";

interface IWord extends ISize, IText, IVariant, IWeight {
  id?: string;
  str?: number;
  color?: string;
  fontSize?: number;
}
export const Title = (props: IWord) => {
  const { text, str } = props;
  return (
    <TitleCss {...props}>
      {str ? text.substring(0, str) + " ..." : text}
    </TitleCss>
  );
};
/*** no fluid Text ***/
export const Text = (props: IWord) => {
  const { fontSize, italic, text, str } = props;
  return (
    <TextCss italic={italic} fontSize={fontSize}>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const TinyText = (props: IWord) => {
  const { str, text } = props;
  return (
    <TextCss {...props} xs>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const SmallText = (props: IWord) => {
  const { str, text } = props;
  return (
    <TextCss {...props} sm>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const MediumText = (props: IWord) => {
  const { str, text } = props;

  return (
    <TextCss {...props} md>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const LargeText = (props: IWord) => {
  const { str, text } = props;

  return (
    <TextCss {...props} lg>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};

export const Label = (props: IWord) => {
  return <LabelCss {...props}>{props.text}</LabelCss>;
};

export const ErrorMsg = ({ text, italic }: IWord) => {
  return (
    <TextCss italic={italic} danger>
      {text}
    </TextCss>
  );
};
