import React, { useEffect } from "react";
import { Flex, Grid } from "styles/globalLayout";
import { useMegaMenuContext } from "./_context";
import { SubMenuItem, SubmenuStyled, SubContainer } from "./_style";
import { useSearchParams } from "react-router-dom";
const SubMenu = () => {
  const { isSubmenuOpen, closeSubmenu } = useMegaMenuContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const handleClick = (query: string): void => {
    setSearchParams(`page=&sub_menu=${query}`);
    closeSubmenu!();
  };
  useEffect(() => {
    const submenu = document.getElementById("submenu");
    submenu?.addEventListener("mouseleave", closeSubmenu!);
    return () => {
      submenu?.removeEventListener("mouseleave", closeSubmenu!);
    };
  }, []);
  return (
    <SubmenuStyled id="submenu" isOpen={isSubmenuOpen!}>
      <SubContainer isOpen={isSubmenuOpen!}>
        <Flex column gap={20}>
          <SubMenuItem onClick={() => handleClick("col_1_1")}>
            col_1_1
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_1_2")}>
            col_1_2
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_1_3")}>
            col_1_3
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_1_4")}>
            col_1_4
          </SubMenuItem>
        </Flex>
        <Flex column gap={20}>
          <SubMenuItem onClick={() => handleClick("col_2_1")}>
            col_2_1
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_2_2")}>
            col_2_2
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_2_3")}>
            col_2_3
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_2_4")}>
            col_2_4
          </SubMenuItem>
        </Flex>
        <Flex column gap={20}>
          <SubMenuItem onClick={() => handleClick("col_3_1")}>
            col_3_1
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_3_2")}>
            col_3_2
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_3_3")}>
            col_3_3
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_3_4")}>
            col_3_4
          </SubMenuItem>
        </Flex>
        <Flex column gap={20}>
          <SubMenuItem onClick={() => handleClick("col_4_1")}>
            col_4_1
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_4_2")}>
            col_4_2
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_4_3")}>
            col_4_3
          </SubMenuItem>
          <SubMenuItem onClick={() => handleClick("col_4_4")}>
            col_4_4
          </SubMenuItem>
        </Flex>
      </SubContainer>
    </SubmenuStyled>
  );
};

export default SubMenu;
