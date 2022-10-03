import React from "react";
import { useRoutes } from "react-router-dom";
import { OrderedListPage, HomePage, HamburgerPage } from "pages/_index";
const AllRoutes = () => {
  const routes = [
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/hamburger",
      element: <HamburgerPage />,
    },
    {
      path: "/form",
      element: <HamburgerPage />,
    },
    {
      path: "/table",
      element: <HamburgerPage />,
    },
    {
      path: "/list",
      element: <OrderedListPage />,
    },
  ];
  const mainRouters = useRoutes(routes);
  return <>{mainRouters}</>;
};

export default AllRoutes;
