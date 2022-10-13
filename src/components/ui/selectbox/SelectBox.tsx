import React, { useRef, useState } from "react";
import { SelectOption, SelectProps } from "./_interface";
import {
  Caret,
  Options,
  Option,
  OptionBadge,
  OptionText,
  SelectWrap,
  Value,
  CheckedIcon,
} from "./_style";
const SelectBox = (props: SelectProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // function selectOption(option: SelectOption) {
  //   if (option !== props.value) props.onChange!(option);
  // }

  return <SelectWrap ref={containerRef}></SelectWrap>;
};

export default SelectBox;
