import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const HamburgerCss = styled(motion.div)<{ open: boolean }>`
  width: 60px;
  height: 45px;
  position: relative;
  margin: 50px auto;
  transform: rotate(0deg);
  transition: 0.5s ease-in-out;
  cursor: pointer;
`;
const Line = styled.span<{ open: boolean }>`
  display: block;
  position: absolute;
  height: 9px;
  width: 100%;
  background: #d3531a;
  border-radius: 9px;
  opacity: 1;
  left: 0;
  transform: rotate(0deg);
  transition: 0.25s ease-in-out;
  &:nth-child(1) {
    top: ${({ open }) => (open ? 15 : 0)}px;
    transform: rotate(${({ open }) => (open ? "45deg" : "0deg")});
  }
  &:nth-child(2) {
    top: 18px;
    opacity: ${({ open }) => (open ? 0 : 1)};
  }
  &:nth-child(3) {
    top: ${({ open }) => (open ? 15 : 36)}px;
    transform: rotate(${({ open }) => (open ? "-45deg" : "0deg")});
  }
  &.open {
  }
`;
const Hamburger = () => {
  const [open, setOpen] = useState<boolean>(false);
  const openMenu = useCallback(() => {
    setOpen((prev) => !prev);
  }, [open]);
  return (
    <HamburgerCss onClick={openMenu} open={open}>
      <Line open={open} />
      <Line open={open} />
      <Line open={open} />
    </HamburgerCss>
  );
};

export default React.memo(Hamburger);
