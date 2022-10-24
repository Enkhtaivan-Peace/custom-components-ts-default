import { Title } from "components/ui/typography/typography";
import React from "react";
import { Container } from "styles/globalLayout";

import styled from "styled-components";
import { motion } from "framer-motion";

const variants = {
  hidden: {
    opacity: 0,
    rotate: -180,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: "easeInOut",
    },
  },
};

const FramerWrapper = styled(motion.div)`
  background-color: gainsboro;
`;

const FramerPage = () => {
  return (
    <Container>
      <FramerWrapper variants={variants} initial="hidden" animate="visible">
        <Title text="Framer effects: " danger />
      </FramerWrapper>
    </Container>
  );
};

export default FramerPage;
