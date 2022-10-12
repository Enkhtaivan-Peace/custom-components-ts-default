import React from "react";
import { useGlobalContext } from "context/GlobalContext";

const HomePage = () => {
  const { isSidebarOpen } = useGlobalContext();

  return <div>HomePage</div>;
};

export default React.memo(HomePage);
