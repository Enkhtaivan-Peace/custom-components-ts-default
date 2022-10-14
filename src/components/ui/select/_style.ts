import styled from "styled-components";
import { FontSize } from "styles/styledFunctions";

export const SelectWrap = styled.div<{ multiple?: boolean }>`
  position: relative;
  width: auto;
  border: 1px solid #d3d4d5;
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.5em;
  border-radius: 0.25em;
  outline: none;
  cursor: pointer;
`;
export const Caret = styled.div<{
  isOpen?: boolean;
}>`
  width: 18px;
  height: 18px;
  background: url(${require("./dropdown_focus.svg").default}) no-repeat center;
  transform: rotate(${({ isOpen }) => (isOpen ? "180deg" : "0deg")});
`;

export const Value = styled.span`
  flex-grow: 1;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const Options = styled.ul<{ isOpen: boolean }>`
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 15em;
  overflow-y: auto;
  border: 0.05em solid #777;
  border-radius: 0.25em;
  width: 100%;
  display: ${({ isOpen }) => (isOpen ? "block" : "none")};
  position: absolute;
  left: 0;
  top: calc(100% + 0.25em);
  background-color: white;
  z-index: 100;
`;

export const Option = styled.li`
  display: flex;
  justify-content: space-between;
  padding: 0.8em 0.5em;
  cursor: pointer;
`;

export const OptionBadge = styled.button`
  display: flex;
  align-items: center;
  padding: 5px;
  gap: 10px;
  border: 0.05em solid #777;
  border-radius: 0.25em;
  cursor: pointer;
  background: none;
  outline: none;
  ${FontSize}
`;
export const OptionText = styled.span<{ isChosen: boolean }>`
  color: ${({ isChosen }) => (isChosen ? "var(--font-contrast)" : "initial")};
`;

export const CheckedIcon = styled.span<{ isChosen: boolean }>`
  width: 18px;
  height: 18px;
  background: ${({ isChosen }) => {
    return isChosen
      ? `url(${require("./icon_select_selected.svg").default}) no-repeat
    center`
      : `none`;
  }};
`;
