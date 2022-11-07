import styled from "styled-components";
import { motion } from "framer-motion";
export const ToasterStyled = styled(motion.div)<{ isShowtoast?: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  background: teal;
  padding: 10px;
  z-index: 99;
  transition: 0.3s ease-out;
`;
