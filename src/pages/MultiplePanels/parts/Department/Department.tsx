import { IconBtn } from "components/ui/button/Button";
import { SmallText } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import React from "react";
import styled from "styled-components";
import { Flex } from "styles/globalLayout";
import { Padding10 } from "styles/spacing";
import { BiDetail } from "react-icons/bi";
const DepStyled = styled.div<{ isActive?: boolean }>`
  cursor: pointer;
  transition: var(--transition);
  background: ${({ isActive }) => (isActive ? "var(--color-light)" : "none")};
  :hover {
    background: var(--color-light);
  }
  button svg {
    font-size: var(--font-size-xxl);
  }
`;
const Department = (props: any) => {
  const { id, department, onClick, activeIndex } = props;
  const { updatePanel3ActiveIndex, updateChosenItemId, chosenItemId } =
    useMultiplePanelCtx();
  const handleClick = () => {
    updatePanel3ActiveIndex!(2);
    updateChosenItemId!(id);
  };

  const isActive = id === chosenItemId;

  return (
    <DepStyled isActive={isActive}>
      <Flex padding={Padding10} between>
        <SmallText text={`${id + 1}.  ${department}`} />
        <IconBtn
          icon={<BiDetail />}
          onClick={handleClick}
          color="var(--color-primary)"
        />
      </Flex>
    </DepStyled>
  );
};

export default Department;
