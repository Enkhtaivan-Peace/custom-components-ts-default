import { Counter } from "components/Counter/Counter";
import Hamburger from "components/ui/hamburger/Hamburger";
import { SmallText } from "components/ui/typography/typography";
import React from "react";
import { selectGlobalStore, toggleSidebar } from "redux/sidebar/sidebarSlice";
import { useAppDispatch, useAppSelector } from "redux/hooks";

const SidebarPage = () => {
  const { isSidebarOpen } = useAppSelector(selectGlobalStore);
  const dispatch = useAppDispatch();
  const handleClick = () => {
    console.log("aaaaaaaaa: ", isSidebarOpen);
    dispatch(toggleSidebar({}));
  };
  return (
    <div>
      <Hamburger onClick={handleClick} />
      <SmallText text="мобайл дэлгэцэн дээр харвал яг харагдана" />
    </div>
  );
};

export default React.memo(SidebarPage);
