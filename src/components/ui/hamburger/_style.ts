import styled from "styled-components";
import { IVariant } from "styles/styleTypes";
interface IHamCss extends IVariant {
  open: boolean;
}
export const HamCss = styled.button<IHamCss>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 2rem;
  height: 2rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 10;
  &:focus {
    outline: none;
  }
  div {
    width: 2rem;
    height: 0.25rem;
    position: relative;
    border-radius: 10px;
    transform-origin: 1px;
    transition: all 0.3s linear;
    background: ${(props) =>
      props.open
        ? "#0D0C1D"
        : props.primary
        ? "var(--color-primary)"
        : props.secondary
        ? "var(--color-secondary)"
        : props.success
        ? "var(--color-success)"
        : props.info
        ? "var(--color-info)"
        : props.warning
        ? "var(--color-warning)"
        : props.danger
        ? "var(--color-danger)"
        : props.light
        ? "var(--color-light)"
        : props.dark
        ? "var(--color-dark)"
        : "#8c8c8c"};

    :first-child {
      transform: ${({ open }) => (open ? "rotate(45deg)" : "rotate(0)")};
    }
    :nth-child(2) {
      opacity: ${({ open }) => (open ? "0" : "1")};
      transform: ${({ open }) => (open ? "translateX(20px)" : "translateX(0)")};
    }
    :nth-child(3) {
      transform: ${({ open }) => (open ? "rotate(-45deg)" : "rotate(0)")};
    }
  }
`;
