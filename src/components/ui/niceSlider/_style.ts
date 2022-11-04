import styled from "styled-components";
export const NSliderStyled = styled.div`
  overflow: hidden;
`;
export const NSlideContainer = styled.div<{ xVal?: number }>`
  display: flex;
  gap: 20px;
  width: 300%;
  height: 100%;
  transform: translateX(${({ xVal }) => (xVal ? xVal : 0)}px);
  transition: var(--transition);
`;
export const NSlideStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 150px;
  height: 300px;
  background: chocolate;
  :nth-child(1) {
    /* transform: translate(20px 20px);
    rotate: -10deg; */
  }
`;

export const ControlsStyled = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px;
`;
