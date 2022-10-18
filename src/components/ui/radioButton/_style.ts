import styled from "styled-components";
interface IRadioCss {
  defaultChecked?: boolean | number | undefined | null;
}

export const RadioLabel = styled.label`
  display: flex;
  gap: 10px;
`;
export const RadioStyled = styled.input<IRadioCss>``;
