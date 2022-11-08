import styled, { css } from "styled-components";
import { motion } from "framer-motion";
export const ToasterStyled = styled(motion.div)<{
  isShowtoast?: boolean;
  position?: string;
}>`
  max-width: 400px;
  position: absolute;
  background: teal;
  padding: 10px;
  z-index: 99;
  transition: 0.3s ease-out;

  ${({ position, isShowtoast }) => {
    switch (position) {
      case "top":
        return css`
          left: 0;
          right: 0;
          margin-left: auto;
          margin-right: auto;
        `;
      case "right":
        return css`
          top: 0;
          right: 0;
        `;
      case "bottom":
        return css`
          bottom: 0;
          left: 0;
          right: 0;
          margin-left: auto;
          margin-right: auto;
        `;
      case "left":
        return css`
          top: 0;
          left: 0;
        `;
      default:
        return css`
          top: 0;
          left: 0;
        `;
    }
  }}
`;
