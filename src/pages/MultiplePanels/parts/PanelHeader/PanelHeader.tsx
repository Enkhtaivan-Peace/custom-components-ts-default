import React, { useState, useMemo } from "react";
import styled from "styled-components";
import Box from "components/ui/box/Box";
import { IconBtn } from "components/ui/button/Button";
import { Flex } from "styles/globalLayout";
import { Padding20 } from "styles/spacing";
import { AiOutlineUserAdd } from "react-icons/ai";
import { MdOutlineEdit } from "react-icons/md";
import { BsListOl } from "react-icons/bs";
import SearchInputUI from "components/ui/input/SearchInputUI";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";

const PanelHeader = () => {
  const { updateActiveIndex } = useMultiplePanelCtx();
  return (
    <Box bg="#fff">
      <Flex gap={20} margin={{ mb: 10 }} padding={Padding20}>
        <IconBtn
          icon={<AiOutlineUserAdd />}
          onClick={() => updateActiveIndex!(1)}
        />
        <IconBtn icon={<MdOutlineEdit />} />
        <IconBtn icon={<BsListOl />} onClick={() => updateActiveIndex!(0)} />
        <SearchInputUI
          inputname={"panel_search"}
          id="search"
          placeholder="нэрээр хайх"
        />
      </Flex>
    </Box>
  );
};

export default PanelHeader;
