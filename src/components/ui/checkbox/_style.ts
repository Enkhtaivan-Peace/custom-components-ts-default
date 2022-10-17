import styled from "styled-components";
export const CheckWrap = styled.div`
  display: flex;
  align-items: center;
`;
export const RealCheck = styled.div<{ disabled?: boolean }>`
  position: relative;
  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-65%, -60%);
    z-index: 0;
    cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  }
`;
export const CheckStyle = styled.input<{ disabled: boolean }>`
  appearance: none;
  width: 2rem;
  height: 2rem;
  margin-right: 0.5em;
  border: 0.15em solid;
  border-color: ${({ disabled }) => (disabled ? "grey" : "#007a7e")};
  border-radius: 0.15em;
  outline: none;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  z-index: 99;
  &:checked {
    z-index: 99;
    background: ${({ disabled }) => (disabled ? "grey" : "#007a7e")};
  }
`;
