import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
export const MegaMenuStyled = styled.nav<{ activeIndex: number }>`
  padding: 10px;
  background: silver;
  ul {
    display: flex;
    justify-content: space-around;
  }
  ul li:nth-child(${({ activeIndex }) => activeIndex}) {
    button {
      color: green;
    }
  }
`;
export const MegaMenuItemStyled = styled.li<{}>``;

export const MegaLink = styled(Link)`
  color: chocolate;
  :hover {
    color: sienna;
  }
`;

export const SubmenuStyled = styled.div<{ isOpen: boolean }>`
  position: relative;
  ${({ isOpen }) => {
    return css`
      opacity: ${isOpen ? 1 : 0};
      padding: 10px;
      height: ${isOpen ? 200 : 0}px;
      background: ${isOpen ? "teal" : "silver"};
    `;
  }}
  transition: var(--transition);
`;

export const SubMenuItem = styled.button`
  outline: none;
  background: none;
  border: none;
  cursor: pointer;
`;
export const SubContainer = styled.div<{ isOpen: boolean }>`
  display: flex;
  justify-content: space-around;
  width: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  visibility: ${({ isOpen }) => (isOpen ? "visible" : "hidden")};
`;
