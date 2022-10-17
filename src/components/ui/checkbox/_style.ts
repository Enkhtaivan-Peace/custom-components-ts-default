import styled, { css } from "styled-components";
import { ICHeckbox } from "./_interface";
interface ICheckCss {
  disabled?: boolean;
  fill?: boolean;
  checked?: boolean;
}

const Cursor = css<{ disabled?: boolean }>`
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
`;
export const CheckWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
`;
export const RealCheck = styled.div<ICheckCss>`
  position: relative;
  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-60%, -60%);
    z-index: 0;
    ${Cursor}
  }
`;
export const CheckStyle = styled.input<ICheckCss>`
  appearance: none;
  width: 2rem;
  height: 2rem;
  z-index: 99;
  outline: none;
  border: 0.15em solid;
  border-radius: 0.15em;
  border-color: ${({ disabled }) => (disabled ? "grey" : "#007a7e")};
  ${Cursor}
  transition: var(--transition);
  &:checked {
    background: ${({ disabled, fill }) => (disabled ? "grey" : "#007a7e")};
  }
`;

export const FillCheck = styled.div<{ disabled?: boolean }>`
  position: relative;
  overflow: hidden;
`;
export const FillCheckStyled = styled.input<ICheckCss>`
  appearance: none;
  width: 2rem;
  height: 2rem;
  z-index: 99;
  outline: none;
  border: 0.15em solid;
  border-radius: 0.15em;
  border-color: ${({ disabled }) => (disabled ? "grey" : "#007a7e")};
  ${Cursor}
  transition: var(--transition);
  &:before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    translate: -50% -65%;
    width: ${({ checked }) => (checked ? 20 : 0)}px;
    height: ${({ checked }) => (checked ? 20 : 0)}px;
    background: #007a7e;
    border-radius: 0.15em;
    transition: var(--transition);
  }
`;

export const Switch = styled.div`
  position: relative;
  width: 60px;
  height: 28px;
  background: #b3b3b3;
  border-radius: 32px;
  padding: 4px;
  transition: 300ms all;

  &:before {
    transition: 300ms all;
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 35px;
    top: 50%;
    left: 4px;
    background: white;
    transform: translate(0, -50%);
  }
`;

export const SwitchStyled = styled(CheckStyle)`
  opacity: 0;
  position: absolute;
  width: 60px;
  &:checked + ${Switch} {
    background: #007a7e;

    &:before {
      transform: translate(32px, -50%);
    }
  }
`;
