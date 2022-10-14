import React, { useEffect, useRef, useState, FC } from "react";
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
import { MultipleSelectProps, SelectOption } from "./_interface";
const SelectMulti: FC<MultipleSelectProps> = (props): JSX.Element => {
  const {
    values,
    options,
    onChange,
    inputName,
    primary,
    secondary,
    success,
    info,
    warning,
    danger,
    light,
    dark,
    disabled,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    xxxl,
  } = props;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  function clearOptions() {
    onChange!([]);
  }
  function selectOption(option: SelectOption) {
    if (values!.includes(option)) {
      onChange!(values!.filter((o: SelectOption) => o !== option));
    } else {
      onChange!([...values!, option]);
    }
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target != containerRef.current) return;
      switch (e.code) {
        case "Enter":
        case "Space":
          setIsOpen((prev) => !prev);
          if (isOpen) selectOption(options[highlightedIndex]);
          break;
        case "ArrowUp":
        case "ArrowDown": {
          if (!isOpen) {
            setIsOpen(true);
            break;
          }
          const newValue = highlightedIndex + (e.code === "ArrowDown" ? 1 : -1);
          if (newValue >= 0 && newValue < options.length) {
            setHighlightedIndex(newValue);
          }
          break;
        }
        case "Escape":
          setIsOpen(false);
          break;
      }
    };
    containerRef.current?.addEventListener("keydown", handler);

    return () => {
      containerRef.current?.removeEventListener("keydown", handler);
    };
  }, [isOpen, highlightedIndex, options]);
  return (
    <SelectWrap
      ref={containerRef}
      onBlur={() => setIsOpen(false)}
      onClick={() => setIsOpen((prev) => !prev)}
      tabIndex={0}
      multiple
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
      disabled={disabled}
    >
      {/*  default chosen select value  */}
      <Value>
        {values!.length > 0
          ? values!.map((v: SelectOption) => (
              <OptionBadge
                key={v.value}
                onClick={(e) => {
                  e.stopPropagation();
                  selectOption(v);
                }}
              >
                {v.label}
                <span>&times;</span>
              </OptionBadge>
            ))
          : "ямарч утга сонгоогүй байна"}
      </Value>
      <Caret isOpen={isOpen} />

      <Options isOpen={isOpen}>
        {options.map((option, index) => (
          <Option
            onClick={(e) => {
              e.stopPropagation();
              selectOption(option);
              setIsOpen(false);
              setHighlightedIndex(index);
            }}
            onMouseEnter={() => setHighlightedIndex(index)}
            key={option.value}
          >
            <OptionText isChosen={index === highlightedIndex}>
              {option.label}
            </OptionText>
            <CheckedIcon isChosen={index === highlightedIndex} />
          </Option>
        ))}
      </Options>
    </SelectWrap>
  );
};

export default SelectMulti;
