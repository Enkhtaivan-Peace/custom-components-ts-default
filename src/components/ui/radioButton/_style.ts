import styled from "styled-components";
interface IRadioCss {
  defaultChecked?: boolean | number | undefined | null;
}

export const RadioLabel = styled.label`
  display: flex;
  gap: 10px;
`;
export const RadioStyled = styled.input<IRadioCss>``;

/*** shine radio box ***/
export const RList = styled.div<{ column?: boolean }>`
  display: flex;
  flex-direction: ${({ column }) => (column ? "column" : "row")};
  gap: ${({ column }) => (column ? "0" : "10px")};
`;

export const RadioWrapper = styled.div<{}>`
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 10px 0;
`;

export const Radio = styled.div<{ isActive: boolean; disabled?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  border: 2px solid;
  border-radius: 3px;
  border-color: ${({ disabled }) => (disabled ? "grey" : "#007a7e")};
  background: ${({ isActive, disabled }) =>
    disabled ? "grey" : isActive ? "#007a7e" : "none"};
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  pointer-events: ${({ disabled }) => (disabled ? "none" : "")};
  transition: var(--transition);
  svg {
    color: #fff;
  }
`;

export const RLabel = styled.label``;
