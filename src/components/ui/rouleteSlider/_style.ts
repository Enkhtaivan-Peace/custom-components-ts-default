import styled, { keyframes } from "styled-components";

export const RSliderStyled = styled.div`
  overflow: hidden;
  background: silver;
`;
export const RSlideContainer = styled.div<{ xVal?: number }>`
  display: flex;
  position: relative;
  width: 100%;
  justify-content: center;
  align-items: center;
  padding: 200px;
  transition: var(--transition);
  div {
    position: absolute;
    top: 50%;
  }
`;

export const ControlsStyled = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px;
`;

const rotate = keyframes`
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(359deg);
    }
`;
export const CircleStyled = styled.div`
  width: 1200px;
  height: 1200px;
  border-radius: 50%;
  background: lightcoral;
  position: relative;
  rotate: 180deg;
  transition: var(--transition);
  /* animation: ${rotate} 45s infinite ease; */
  div {
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: 50%;
    left: 50%;
    width: 150px;
    height: 250px;
    background: steelblue;
  }
`;
