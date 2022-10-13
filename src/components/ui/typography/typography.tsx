import React from "react";
import { TitleCss, TextCss, LabelCss } from "./_style";
import { ISize, IText, IVariant, Variant } from "styles/styleTypes";

interface IWord extends ISize, IText, IVariant {
  str?: number;
  color?: string;
  fontSize?: number;
}
export const Title = (props: IWord) => {
  const {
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
    primary,
    secondary,
    success,
    info,
    warning,
    danger,
    light,
    dark,
  } = props;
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
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TitleCss>
  );
};

export const Text = (props: IWord) => {
  const { fontSize, italic, text, str } = props;
  return (
    <TextCss italic={italic} fontSize={fontSize}>
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const TinyText = ({
  italic,
  text,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  str,
}: IWord) => {
  return (
    <TextCss
      xs
      italic={italic}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const SmallText = ({
  italic,
  text,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  str,
}: IWord) => {
  return (
    <TextCss
      italic={italic}
      sm
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const MediumText = ({
  italic,
  text,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  str,
}: IWord) => {
  return (
    <TextCss
      italic={italic}
      md
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};
export const LargeText = ({
  italic,
  text,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  str,
}: IWord) => {
  return (
    <TextCss
      lg
      italic={italic}
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
    >
      {str ? text.substring(0, str) + " ..." : text}
    </TextCss>
  );
};

export const Label = ({
  italic,
  text,
  primary,
  secondary,
  success,
  info,
  warning,
  danger,
  light,
  dark,
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
  xxxl,
}: IWord) => {
  return (
    <LabelCss
      primary={primary}
      secondary={secondary}
      success={success}
      info={info}
      warning={warning}
      danger={danger}
      light={light}
      dark={dark}
      italic={italic}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      xl={xl}
      xxl={xxl}
      xxxl={xxxl}
    >
      {text}
    </LabelCss>
  );
};

export const ErrorMsg = ({ text, italic }: IWord) => {
  return (
    <TextCss italic={italic} danger>
      {text}
    </TextCss>
  );
};
