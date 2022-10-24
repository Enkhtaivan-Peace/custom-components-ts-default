import styled from "styled-components";
import { motion } from "framer-motion";
export const TabStyled = styled.div`
  /* background: slategrey; */
`;

export const TabHeaderStyled = styled.div`
  /* background: sandybrown; */
`;

export const TabPanelsStyled = styled.div<{
  activeIndex: number;
  headerType: string;
}>`
  position: relative;
  min-height: 50px;
  padding: 10px;
  background: seashell;
  border: ${({ headerType }) =>
    headerType === "bordered" ? "1px solid grey" : "none"};
  border-top: none;
  border-bottom-left-radius: ${({ headerType }) =>
    headerType === "bordered" ? "10px" : "none"};
  border-bottom-right-radius: ${({ headerType }) =>
    headerType === "bordered" ? "10px" : "none"};
  div:nth-child(${({ activeIndex }) => activeIndex}) {
    display: block;
    opacity: 1;
    transform: translateX(0);
  }
`;

export const Panel = styled(motion.div)<{ activeIndex?: number }>`
  display: none;
  width: 100%;
  opacity: 0;
  transform: translateX(-110%);
  /* background: seagreen; */
  transition: var(--transition);
`;
