import styled, { keyframes } from "styled-components";
import { UIBackgroundColor } from "../_uiStyle";
export const LoaderStyled = styled.div``;

const Circle = keyframes`
 0%, 100% {
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(1800deg);
    animation-timing-function: cubic-bezier(0, 0.5, 0.5, 1);
  }
  100% {
    transform: rotateY(3600deg);
  }
`;
export const CircleSpinner = styled.div`
  display: inline-block;
  transform: translateZ(1px);
  div {
    display: inline-block;
    width: 64px;
    height: 64px;
    margin: 8px;
    border-radius: 50%;
    background: #fcf;
    animation: ${Circle} 2.4s cubic-bezier(0, 0.2, 0.8, 1) infinite;
  }
`;

const Ring = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const RingSpinner = styled.div`
  display: inline-block;
  width: 80px;
  height: 80px;
  :after {
    content: " ";
    display: block;
    width: 64px;
    height: 64px;
    margin: 8px;
    border-radius: 50%;
    border: 6px solid #fcf;
    border-color: #fcf transparent #fcf transparent;
    animation: ${Ring} 1.2s linear infinite;
  }
`;

const Fb = keyframes`
 0% {
    top: 8px;
    height: 64px;
  }
  50%, 100% {
    top: 24px;
    height: 32px;
  }
`;
export const FbSpinner = styled.div`
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  div {
    display: inline-block;
    position: absolute;
    left: 8px;
    width: 16px;
    background: #fcf;
    animation: ${Fb} 1.2s cubic-bezier(0, 0.5, 0.5, 1) infinite;
    :nth-child(1) {
      left: 8px;
      animation-delay: -0.24s;
    }
    :nth-child(2) {
      left: 32px;
      animation-delay: -0.12s;
    }
    :nth-child(3) {
      left: 56px;
      animation-delay: 0;
    }
  }
`;
const Heart = keyframes`
  0% {
    transform: scale(0.95);
  }
  5% {
    transform: scale(1.1);
  }
  39% {
    transform: scale(0.85);
  }
  45% {
    transform: scale(1);
  }
  60% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(0.9);
  }
`;
export const HeartSpinner = styled.div`
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  transform: rotate(45deg);
  transform-origin: 40px 40px;
  div {
    top: 32px;
    left: 32px;
    position: absolute;
    width: 32px;
    height: 32px;
    background: #fcf;
    animation: ${Heart} 1.2s infinite cubic-bezier(0.215, 0.61, 0.355, 1);
    ::after,
    ::before {
      content: " ";
      position: absolute;
      display: block;
      width: 32px;
      height: 32px;
      background: #fcf;
    }
    ::after {
      top: -24px;
      border-radius: 50% 50% 0 0;
    }
    ::before {
      left: -24px;
      border-radius: 50% 0 0 50%;
    }
  }
`;
const FullR = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;
export const FullRing = styled.div`
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  div {
    box-sizing: border-box;
    display: block;
    position: absolute;
    width: 64px;
    height: 64px;
    margin: 8px;
    border: 8px solid #fcf;
    border-radius: 50%;
    animation: ${FullR} 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    border-color: #fcf transparent transparent transparent;
    :nth-child(1) {
      animation-delay: -0.45s;
    }
    :nth-child(2) {
      animation-delay: -0.3s;
    }
    :nth-child(3) {
      animation-delay: -0.15s;
    }
  }
`;
const Roller = keyframes`
0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;
export const RollerSpinner = styled.div`
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  div {
    animation: ${Roller} 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    transform-origin: 40px 40px;
    :after {
      content: " ";
      display: block;
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #fcf;
      margin: -4px 0 0 -4px;
    }
    :nth-child(1) {
      animation-delay: -0.036s;
    }
    :nth-child(1):after {
      top: 63px;
      left: 63px;
    }
    :nth-child(2) {
      animation-delay: -0.072s;
    }
    :nth-child(2):after {
      top: 68px;
      left: 56px;
    }
    :nth-child(3) {
      animation-delay: -0.108s;
    }
    :nth-child(3):after {
      top: 71px;
      left: 48px;
    }
    :nth-child(4) {
      animation-delay: -0.144s;
    }
    :nth-child(4):after {
      top: 72px;
      left: 40px;
    }
    :nth-child(5) {
      animation-delay: -0.18s;
    }
    :nth-child(5):after {
      top: 71px;
      left: 32px;
    }
    :nth-child(6) {
      animation-delay: -0.216s;
    }
    :nth-child(6):after {
      top: 68px;
      left: 24px;
    }
    :nth-child(7) {
      animation-delay: -0.252s;
    }
    :nth-child(7):after {
      top: 63px;
      left: 17px;
    }
    :nth-child(8) {
      animation-delay: -0.288s;
    }
    :nth-child(8):after {
      top: 56px;
      left: 12px;
    }
  }
`;
